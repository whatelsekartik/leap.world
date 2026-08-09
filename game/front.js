// import settings from './settings';
// no imports - no build step, instead of using settings.authHost
const hasChat = window.location.href.includes('chat')
const ROUTE_QUERY_PARAM = 'route'
const ROUTE_GLOBAL_KEY = 'raceRouteEncoded'

captureEncodedRouteFromUrl()
registerAssetServiceWorker()

function registerAssetServiceWorker() {
  if (!('serviceWorker' in navigator)) return
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.warn('Asset service worker registration failed', err)
    })
  })
}

function getAuthHost() {
  // IP address as URL or localhost - change to port 9000 or 9444 with SSL
  if (!window.location.hostname.match(/[a-z]/i) || window.location.href.includes('local')) {
    // return window.location.protocol + '//' + window.location.hostname + ':' + (window.location.protocol.indexOf('https') !== -1 ? 9443 : 9000)
    return window.location.protocol + '//' + window.location.hostname + ":" + window.location.port;
  }
  // domain name will get web. prefix i.e. web.bad.city
  const chunks = window.location.origin.split('//')[1].split('.')
  const origin = chunks.slice(chunks.length - 2).join('.')
  return window.location.protocol + '//web.' + origin
}
const authHost = getAuthHost()
let frame = null

function captureEncodedRouteFromUrl() {
  const encodedRoute = getURLParameter(ROUTE_QUERY_PARAM)
  if (!encodedRoute || typeof globalThis === 'undefined') return
  globalThis[ROUTE_GLOBAL_KEY] = encodedRoute
}

function getEncodedRouteForUrl() {
  const fromUrl = getURLParameter(ROUTE_QUERY_PARAM)
  if (fromUrl) {
    if (typeof globalThis !== 'undefined') globalThis[ROUTE_GLOBAL_KEY] = fromUrl
    return fromUrl
  }
  if (typeof globalThis !== 'undefined') return globalThis[ROUTE_GLOBAL_KEY] || null
  return null
}

// What's going on here
// 1. Frame source is being set to authHost + /auth/remote_task
// 2. Once it loads the frame is shown

// 3. Now the communication is happening through window.postMessage
// 4. front.js Posts 'request_login' to Web frame
// 5. The answer comes back through onFrameMessage: action 'login'
// 6. using window.postMessage it passes that reply to Authorize.js that can authorize with the game server

// 7. Now it's waiting for 'join_server' message from the frame
// 8. When the message comes it contains game server info like server hash

setTimeout(() => {
  init()
})

async function init() {
  const refferral = getURLParameter('ref')
  const refParam = refferral ? ('/' + refferral) : ''
  const routeParam = getEncodedRouteForUrl()
  const routeQuery = routeParam ? ('?route=' + encodeURIComponent(routeParam)) : ''
  showSplashScreen()
  registerFrameMessageListeners()
  frame = await loadFrame(authHost + '/join', 'main-frame')
  // frame.contentWindow.postMessage({
  //   task: 'request_login',
  // }, authHost)
  // if (window.location.origin.includes('bad') || window.location.origin.includes('hop') || window.location.origin.includes('local')) {
  //   // await loadFrame(authHost + '/player/account', 'logged-frame')
  //   if (hasChat) {
  //     await loadFrame(authHost + '/chat', 'chat-frame')
  //   } else {
  //     await loadFrame(authHost + '/player/leaderboard', 'secondary-frame')
  //   }
  // }

  var isWindow = !!window.opener;
  var target = isWindow ? window.opener : window.parent;
  target.postMessage({
        action: 'join_server',
        url: 'http://localhost:8003',
        hash: 'SDBYX',
        route: ''
    }, authHost);

  if (window.location.origin.includes('hop.earth')) {
    frontFrame.classList.add('hop-earth')
  }
}

function showSplashScreen() {
  const splash = document.getElementById('splash-overlay')
  if (splash) splash.className = ''
}

const frontFrame = document.querySelector('#front-frame')

function loadFrame(url, className) {
  const existingFrame = frontFrame.querySelector(':scope > .' + className)
  if (existingFrame) frontFrame.removeChild(existingFrame)
  // create iframe for Web client
  const iframe = document.createElement('iframe')
  iframe.classList.add(className)
  iframe.allowTransparency = true
  if (className === 'main-frame') {
    frame = iframe
  }
  // const observer = new MutationObserver((event) => event.stopPropagation())
  // observer.observe(iframe, { childList: true, subtree: true })
  frontFrame.classList.add('hidden')
  frontFrame.appendChild(iframe)

  return new Promise((resolve) => {
    iframe.addEventListener('load', () => {
      frontFrame.classList.remove('hidden')
      // this frame will can load much earlier than the client so it will just keep spamming until it's heard
      resolve(iframe)
    }, false)
    iframe.src = url
  })
}

function registerFrameMessageListeners() {
  window.addEventListener('message', (event) => event.origin === authHost && onFrameMessage(event.data, event), false)
}

window['openAuthFrame'] = async (path) => {
  const targetPath = path || '/auth/authenticate'
  return loadFrame(authHost + targetPath, 'main-frame')
}

function onFrameMessage(data, event) {
  if (data.action === 'remove') {
    // not used, try experimenting more to get rid of "Failed to fetch" caused by frontFrame.removeChild during unfinished iframe fetch calls
    const srcIframe = Array.prototype.find.call(document.querySelector('#front-frame').querySelectorAll('iframe'), el => el.contentWindow === event.source)
    srcIframe.parentElement.removeChild(srcIframe)
  } else if (data.action === 'login') {
    handleLoggedIn(data)
  } else if (data.action === 'join_server') {
    handleJoinServer(data)
  } else if (data.action === 'open_route') {
    handleOpenRoute(data)
  } else if (data.action === 'login_page_loaded') {
    // just pass the message to Authorize
    postToAuthorize('frame_login_page_loaded')
  }
}

let appLoggedIn

function handleLoggedIn(data) {
  // if there's server in url will be picked up
  const serverHash = getURLParameter('server') || window['directServer'] // hardcoded server in custom-config.json
  // console.log('server hash is', serverHash)
  if (!isInGameAuthFlow) {
    if (!serverHash) {
      // show server list if no server in URL
      loadServerListInFrame()
    } else {
      showSpinner()
    }
  }

  appLoggedIn = new Promise((resolve) => {
    postToAuthorize('frame_logged_in', data).then(() => {
      if (isInGameAuthFlow) {
        killFrame()
        window['reopenMapAndRefreshRaceLeaderboard']()
        resolve()
        return
      }

      // when Authorize sent log in request now can join the server
      if (serverHash) {
        loadServerJoinInFrame(serverHash)
      }
      resolve()
    })
  })
}

// complete removal of embedded frames - each is running processes of all their pluings etc
function killFrame() {
  frontFrame.classList.add('hidden')
  frontFrame.querySelectorAll('iframe').forEach(iframe => {
    frontFrame.removeChild(iframe)
    // iframe.contentWindow.postMessage({
    //   task: 'kill_window',
    // }, authHost)
  })
}

let isInGameAuthFlow = false

function handleJoinServer(data) {
  if (typeof data.route === 'string' && data.route && typeof globalThis !== 'undefined') {
    globalThis[ROUTE_GLOBAL_KEY] = data.route
  }
  const newurl = getServerLink(data.hash, data.route)
  window.history.pushState({ path: newurl }, '', newurl)
  setupShareLink(newurl, data.nick)

  // hide frame
  frontFrame.addEventListener('click', (event) => event.target === frontFrame && killFrame())

  setTimeout(() => {
    killFrame()

    document.body.tabIndex = -1
    document.body.focus()

    // global hack as front.js doesn't import/share any code with the app
    window['onPressEsc'] = async () => killFrame()
    window['onPressI'] = async () => {
      await window['openAuthFrame']('/player/account')
    }
  }, 3000)

  isInGameAuthFlow = true
  postToAuthorize('frame_join_server', data)
  glog('AUTH', 'Player joining server:', data)
  // appLoggedIn.then(() => {})
}

async function postToAuthorize(task, data) {
  const appAuthorization = await getAppAuthorization()
  appAuthorization.frontCommand(task, data)
}

async function getAppAuthorization() {
  while(!window.appAuthorization) {
    await new Promise(res => setTimeout(res, 300))
  }
  return window.appAuthorization
}

function loadServerListInFrame() {
  frame.src = authHost + '/server/list'
}

function loadServerJoinInFrame(server) {
  // frame.src = authHost + '/server/join/' + server
  frame.src = authHost + "/join"
}

function handleOpenRoute(data) {
  const routeCode = typeof data.route === 'string' ? data.route.trim() : ''
  if (!routeCode) return

  const requestedServerHash = typeof data.server === 'string' ? data.server.trim() : ''
  const serverHash = requestedServerHash || getURLParameter('server') || window['directServer']

  if (typeof globalThis !== 'undefined') {
    globalThis[ROUTE_GLOBAL_KEY] = routeCode
  }

  const newurl = getRouteLink(routeCode, serverHash)
  window.history.replaceState({ path: newurl }, '', newurl)

  if (serverHash) {
    showSpinner()
    loadServerJoinInFrame(serverHash)
    return
  }

  loadServerListInFrame()
}

function getRouteLink(routeCode, serverHash) {
  const currentUrl = new URL(window.location.href)
  currentUrl.searchParams.set(ROUTE_QUERY_PARAM, routeCode)
  if (serverHash) {
    currentUrl.searchParams.set('server', serverHash)
  } else {
    currentUrl.searchParams.delete('server')
  }
  return currentUrl.toString()
}

function getServerLink(hash, routeCode) {
  const encodedRoute = routeCode || getEncodedRouteForUrl()
  let url = window.location.protocol + '//' + window.location.host + window.location.pathname + '?server=' + hash
  if (encodedRoute) {
    url += '&' + ROUTE_QUERY_PARAM + '=' + encodeURIComponent(encodedRoute)
  }
  return url
}

function setupShareLink(url, nick) {
  var newurl = url.replace(/http(s)?:\/\//, '')
  const copyBtn = document.querySelector('#game-link-copy')
  const linkText = document.querySelector('#game-link-text')
  if (!copyBtn) return

  const playerName = nick

  if (playerName) {
    linkText.innerHTML = `<strong style="color: #fff">${playerName}</strong>, share <span style="font-size: 20px; position: absolute" class="blink">🠺</span> `
    newurl += (newurl.includes('?') ? '&' : '?') + 'ref=' + playerName
  } else {
    linkText.innerText = 'Invite friends!'
    setTimeout(() => setupShareLink(url), 3000)
  }

  document.querySelector('#game-link').value = newurl
  copyBtn.onclick = () => {
    copyTextToClipboard(newurl)
    copyBtn.classList.add('copied')
    const txt = copyBtn.textContent
    copyBtn.textContent = 'Copied'
    setTimeout(() => {
      copyBtn.classList.remove('copied')
      copyBtn.textContent = txt
    }, 1000)
  }

  document.querySelector('.joinField').style.display = 'inline-block'
  copyBtn.style.display = 'inline-block'
}

function fallbackCopyTextToClipboard(text) {
  const textArea = document.createElement('textarea')
  textArea.value = text

  // Avoid scrolling to bottom
  textArea.style.top = '0'
  textArea.style.left = '0'
  textArea.style.position = 'fixed'

  document.body.appendChild(textArea)
  textArea.focus()
  textArea.select()

  try {
    const successful = document.execCommand('copy')
    const msg = successful ? 'successful' : 'unsuccessful'
    console.log('Fallback: Copying text command was ' + msg)
  } catch (err) {
    console.error('Fallback: Oops, unable to copy', err)
  }

  document.body.removeChild(textArea)
}

function showSpinner() {
  const spinner = document.getElementById('spinner')
  if (spinner) {
    spinner.className = ''
  }
}

function copyTextToClipboard(text) {
  if (!navigator.clipboard) {
    fallbackCopyTextToClipboard(text)
    return
  }
  navigator.clipboard.writeText(text).then(() => {
    console.log('Async: Copying to clipboard was successful!')
  }, (err) => {
    fallbackCopyTextToClipboard(text)
  })
}

function getURLParameter(nameP, urlP) {
  const url = urlP || window.location.href
  // eslint-disable-next-line no-useless-escape
  const name = nameP.replace(/[\[\]]/g, '\\$&')
  const regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)')
  const results = regex.exec(url)
  if (!results) return null
  if (!results[2]) return ''
  return decodeURIComponent(results[2].replace(/\+/g, ' '))
}

if (typeof window !== 'undefined' && window.location.href.includes('errors')) {
  window.onerror = (e) => {
    alert('onerror:' + e)
  }
  window.addEventListener('error', function (e) {
    alert('Error occurred: ' + e.error.message)
    return false
  })

  window.addEventListener('unhandledrejection', function (e) {
    alert('unhandledrejection' + e.reason.message)
  })
  const originalError = console.error
  console.error = function () {
    alert('console.error:', arguments[0])
    originalError(...arguments)
  }

}