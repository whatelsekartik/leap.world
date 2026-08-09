const auth = new Auth()

function Application(_auth) {
  this.auth = _auth
}

Application.prototype.setupEventListeners = function setupEventListeners() {
  document.querySelectorAll('form').forEach(el => {
    el.addEventListener('submit', e => {
      e.target.querySelectorAll('[type="submit"]').forEach(button => {
        button.setAttribute('disabled', 'disabled')
      })
    })
  })
}

const app = new Application(auth)
app.setupEventListeners()
