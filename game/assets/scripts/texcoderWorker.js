/* eslint-disable no-restricted-globals */

const source = Uint8Array.from([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 7, 8, 1, 4,
  116, 101, 115, 116, 0, 0, 10, 15, 1, 13, 0, 65, 0, 253, 17, 65, 0, 253, 17, 253, 186, 1, 11])
const SIMD_SUPPORT = !!WebAssembly.validate(source)
// var userAgent = typeof navigator !== 'undefined' ? (navigator.userAgent || navigator.vendor) : false
// var isMobile = /android/i.test(userAgent) || /iPad|iPhone|iPod/.test(userAgent)

if (SIMD_SUPPORT) {
  // do not use neon version until mixed with ASTC with SSE enabled simltaneously
  // if (isMobile) importScripts('./texcoder.wasm.neon.js')
  importScripts('./texcoder.wasm.simd.js')
} else {
  importScripts('./texcoder.wasm.js')
}

const viewToHeap = {
  'Int8Array': 'HEAP8', 'Int16Array': 'HEAP16', 'Int32Array': 'HEAP32', 'Uint8Array': 'HEAPU8', 'Uint16Array': 'HEAPU16',
  'Uint32Array': 'HEAPU32', 'Float32Array': 'HEAPF32', 'Float64Array': 'HEAPF64',
}

function array2Heap(module, arrTyped, size) {
  var heap = module[viewToHeap[arrTyped.name]]
  var bytes = arrTyped.BYTES_PER_ELEMENT
  var ptr = module._malloc(size * bytes)
  var startIndex = ptr / bytes
  heap.set(new arrTyped(size), startIndex)
  const obj = {
    'data': heap.subarray(startIndex, startIndex + size),
    'offset': ptr,
    inUse: false,
    free: () => {
      delete obj['data']
      module._free(ptr)
      delete obj.free
    }
  }
  return obj
}

function array2HeapFromArray(module, arr) {
  var arrTyped = arr.constructor
  var heap = module[viewToHeap[arrTyped.name]]
  var bytes = arrTyped.BYTES_PER_ELEMENT
  var ptr = module._malloc(arr.byteLength)
  var startIndex = ptr / bytes
  heap.set(arr, startIndex)
  const obj = {
    'data': heap.subarray(startIndex, startIndex + arr.length),
    'offset': ptr,
    inUse: false,
    free: () => {
      delete obj['data']
      module._free(ptr)
      delete obj.free
    }
  }
  return obj
}

function texcoderWorker() {
  self.onmessage = function (e) {
    const { functionName } = e.data
    if (functionName && self[functionName]) {
      self[functionName](e.data, buildCallback(functionName, e.data.reqId, e.data.time))
    } else if (functionName !== 'init') {
      console.warn('functionName: ', functionName, 'not supported or not exported')
    }
  }
  makeSynchronousAfterModuleLoaded('compressTexture', compressTexture)
  makeSynchronousAfterModuleLoaded('decompressTexture', decompressTexture)
  makeSynchronousAfterModuleLoaded('webpBufferToASTC', webpBufferToASTC)
  makeSynchronousAfterModuleLoaded('webpBufferToDXT', webpBufferToDXT)
  makeSynchronousAfterModuleLoaded('webpGetInfo', webpGetInfo)
  makeSynchronousAfterModuleLoaded('webpDecode', webpDecode)
  self.postMessage('READY')
}
texcoderWorker()

function buildCallback(functionName, reqId, time) {
  return (data, transferrables) => {
    if (!Array.isArray(transferrables)) throw new Error('Bad transferables format')
    self.postMessage({ functionName, reqId, time, result: data }, transferrables)
  }
}

let tcoder
let cDecompressASTC
let loadingTexcoder = texcoder()
const compressors = {'compressASTC': null, 'compressAstcrt': null, 'compressDXT': null, 'compressDXTRyg': null, 'compressDXTGoofy': null, 'compressDXTGoofyRef': null, 'ISPCCompASTC': null}

loadingTexcoder.then((texcoder) => {
  tcoder = texcoder

  cDecompressASTC = tcoder.cwrap('decompressASTC', 'void', ['number', 'number', 'number', 'number', 'number', 'number', 'number', 'number', 'number', 'number'])
  Object.keys(compressors).forEach(fn => {
    compressors[fn] = tcoder.cwrap(fn, 'void', ['number', 'number', 'number', 'number', 'number', 'number', 'number', 'number', 'number', 'number'])
  })
  // cISPCASTCInit = tcoder.cwrap('ISPCASTCInit', 'void')
  cWebpBufferToASTC = tcoder.cwrap('webpBufferToASTC', 'void', ['number', 'number', 'number', 'number', 'number', 'number', 'number', 'number', 'number', 'number'])
  cWebpBufferToDXT = tcoder.cwrap('webpBufferToDXT', 'void', ['number', 'number', 'number', 'number', 'number', 'number', 'number', 'number', 'number', 'number'])
  cWebpGetInfo = tcoder.cwrap('webpGetInfo', 'number', ['number', 'number', 'number'])
  cWebpDecode = tcoder.cwrap('webpDecode', 'number', ['number', 'number'])

  // cISPCASTCInit()
})

let heapArrays = {}
let heapArrays2 = {}
let totalTime = 0

function compressTexture(data, callback) {
  // const data = { compressor: '', imageBuffer: new Uint8Array(1024 * 1024 * 4), alpha: 0,
  // blockX: 4, blockY: 4, imageX: 1024, imageY: 1024, srcBits: 8, quality: 0 }
  const { compressor, imageBuffer, alpha, blockX, blockY, imageX, imageY, srcBits, quality } = data

  let srcArray = heapArrays[imageX * imageY * 4]
  if (!srcArray) {
    // console.log('Texcoder: allocating new SRC heap space', imageX * imageY * 4)
    srcArray = heapArrays[imageX * imageY * 4] = array2Heap(tcoder, Uint8Array, imageX * imageY * 4)
  }
  if (srcArray.inUse) throw new Error('Array in use')
  srcArray.inUse = true

  srcArray.data.set(imageBuffer)

  // Compute the number of ASTC blocks in each dimension
  const blockCountX = Math.trunc((imageX + blockX - 1) / blockX)
  const blockCountY = Math.trunc((imageY + blockY - 1) / blockY)

  // Space needed for 16 bytes of output per compressed block
  const compLen = blockCountX * blockCountY * 16
  // console.log('Texcoder: Comp len:', compLen)

  let dstArray = heapArrays2[compLen]
  if (!dstArray) {
    // console.log('Texcoder: allocating new DST heap space', compLen)
    dstArray = heapArrays2[compLen] = array2Heap(tcoder, Uint8Array, compLen)
  } else {
    dstArray.data.fill(255)
  }
  if (dstArray.inUse) throw new Error('Array in use')
  dstArray.inUse = true

  var time = Date.now()
  console.log('Texcoder: Starting compression using', compressor)
  compressors[compressor](dstArray.offset, srcArray.offset, imageX, imageY, srcBits, blockX, blockY, alpha, compLen, quality)
  totalTime += Date.now() - time
  console.log('Texcoder: Compression time', Date.now() - time, ` total ${totalTime} dimensions: ${imageX} ${imageY}`)

  srcArray.inUse = false
  // srcArray.free()
  const result = new Uint8Array(dstArray.data)
  // dstArray.free()
  dstArray.inUse = false
  callback({
    data: result
  }, [result.buffer])
}

// DO NOT MODIFY - must be exactly the same formula as on C++ side
function ofPow2(vP) {
  let v = vP * 0.8 // lower by 20% so numbers closer to lower power of 2 won't get unreasonably upscaled i.e. 257 to 512 instead of 256
  // find the next power of 2
  v = Math.trunc(v) - 1
  v |= v >> 1
  v |= v >> 2
  v |= v >> 4
  v |= v >> 8
  v |= v >> 16
  v++
  return Math.max(4, v)
}

var infoArr
function getInfoPow2(imageArr) {
  if (!infoArr) infoArr = array2Heap(tcoder, Uint32Array, 3)
  infoArr.data.fill(0)
  cWebpGetInfo(infoArr.offset, imageArr.offset, imageArr.data.length)
  const width = ofPow2(Math.round(infoArr.data[1]))
  const height = ofPow2(Math.round(infoArr.data[2]))
  return { width, height }
}

function decompressTexture(data, callback) {
  const { imageBuffer, alpha, blockX, blockY, imageX, imageY, srcBits, quality } = data

  let newArray = heapArrays[imageX * imageY * 4]
  if (!newArray) {
    console.log('Texcoder: allocating new DST heap space', imageX * imageY * 4)
    newArray = heapArrays[imageX * imageY * 4] = array2Heap(tcoder, Uint8Array, imageX * imageY * 4)
  } else {
    newArray.data.fill(0)
  }

  // Compute the number of ASTC blocks in each dimension
  const blockCountX = Math.trunc((imageX + blockX - 1) / blockX)
  const blockCountY = Math.trunc((imageY + blockY - 1) / blockY)

  // Space needed for 16 bytes of output per compressed block
  const compLen = blockCountX * blockCountY * 16
  console.log('Texcoder: Comp len:', compLen)

  let srcArray = heapArrays2[compLen]
  if (!srcArray) {
    console.log('Texcoder: allocating new COMPRESSED SOURCE heap space', compLen)
    srcArray = heapArrays2[compLen] = array2Heap(tcoder, Uint8Array, compLen)
  }
  srcArray.data.set(imageBuffer)

  var time = Date.now()
  console.log('Texcoder: Starting decompression with Astcenc')
  cDecompressASTC(srcArray.offset, newArray.offset, imageX, imageY, srcBits, blockX, blockY, alpha, compLen, quality)
  console.log('Texcoder: Decompression time', Date.now() - time, 'dimensions:', imageX, imageY)

  // srcArray.free()
  const result = new Uint8Array(newArray.data)
  newArray.free()

  callback({
    data: result
  }, [result.buffer])
}

function webpGetInfo(data, callback) {
  const { imageBuffer } = data

  const srcArray = array2HeapFromArray(tcoder, imageBuffer)
  const dstArray = array2Heap(tcoder, Uint32Array, 3)

  cWebpGetInfo(dstArray.offset, srcArray.offset, srcArray.data.byteLength)
  srcArray.inUse = false

  if (!dstArray.data[0]) {
    throw new Error('Error reading webp info')
  }
  const width = dstArray.data[1]
  const height = dstArray.data[2]
  srcArray.free()
  dstArray.free()
  return { width, height }
}

// returns an initial asynchronous version and replaces it with synchronous version after module is loaded
// this allows to keep the handlers synchronous and be immediately executed upon receiving a message preventing slowdowns when receiving huge amounts of messages
function makeSynchronousAfterModuleLoaded(functionName, handler) {
  self[functionName] = async function (data, callback) {
    // console.log('Texcoder not loaded, waiting...')
    await loadingTexcoder
    // replace with synchronous version
    self[functionName] = handler
    handler(data, callback)
  }
}

function webpBufferToASTC(data, callback) {
  const { imageBuffer, alpha, blockX, blockY, srcBits, quality } = data

  let arrayBuffer = imageBuffer instanceof ArrayBuffer ? new Uint8Array(imageBuffer) : imageBuffer
  if (!(arrayBuffer instanceof Uint8Array)) throw new Error('Texcoder: Entry data must be Uint8Array')
  let byteLength = arrayBuffer.byteLength
  // console.log('Texcoder: allocating new SRC heap space', byteLength)

  const srcArray = array2HeapFromArray(tcoder, arrayBuffer)

  const { width, height } = getInfoPow2(srcArray)
  if (!width || !height) throw new Error('Width or height returned as 0. Memory problem again?')

  // Compute the number of ASTC blocks in each dimension
  const blockCountX = Math.trunc((width + blockX - 1) / blockX)
  const blockCountY = Math.trunc((height + blockY - 1) / blockY)

  // Space needed for 16 bytes of output per compressed block, * 2 for mipmaps
  const compLen = Math.floor(blockCountX * blockCountY * 16 * 1.4)
  let dstArray = array2Heap(tcoder, Uint8Array, compLen)
  var time = Date.now()
  const hasAlpha = cWebpBufferToASTC(dstArray.offset, compLen, srcArray.offset, byteLength, width, height, srcBits, blockX, blockY, alpha)
  // console.log('Texcoder: Webp to ASTC time', Date.now() - time, 'dimensions:', width, height, 'alpha:', hasAlpha)

  srcArray.free()
  const result = new Uint8Array(dstArray.data)
  dstArray.free()
  callback({
    data: result,
    width,
    height,
  }, [result.buffer])
}

function webpBufferToDXT(data, callback) {
  const { imageBuffer, blockX, blockY, srcBits, quality } = data

  let arrayBuffer = imageBuffer instanceof ArrayBuffer ? new Uint8Array(imageBuffer) : imageBuffer
  if (!(arrayBuffer instanceof Uint8Array)) throw new Error('Texcoder: Entry data must be Uint8Array')
  let byteLength = arrayBuffer.byteLength
  // console.log('Texcoder: allocating new SRC heap space', byteLength)

  const srcArray = array2HeapFromArray(tcoder, arrayBuffer)

  let { width, height } = getInfoPow2(srcArray)
  if (!width || !height) throw new Error('Texcoder: Width or height returned as 0. Memory problem again?')

  // Compute the number of DXT blocks in each dimension
  const blockCountX = Math.trunc((width + blockX - 1) / blockX)
  const blockCountY = Math.trunc((height + blockY - 1) / blockY)

  // Space needed for 16 bytes of output per compressed block
  const compLen = Math.floor(blockCountX * blockCountY * 16 * 1.4)
  let dstArray = array2Heap(tcoder, Uint8Array, compLen)

  var time = Date.now()
  const hasAlpha = cWebpBufferToDXT(dstArray.offset, compLen, srcArray.offset, byteLength, width, height, srcBits, blockX, blockY, false)

  // console.log('Texcoder: Webp to DXT time', Date.now() - time, 'dimensions:', width, height, 'alpha:', hasAlpha)

  srcArray.free()

  let result
  if (hasAlpha) {
    result = new Uint8Array(dstArray.data)
  } else {
    // TODO: change RGBA to RGB to save 25% memory, will it be converted back to RGBA when uploading to GPU?
    result = new Uint8Array(dstArray.data.subarray(0, compLen / 2)) // non alpha version has 8 bytes per block so second half is empty
  }
  dstArray.free()
  callback({
    data: result,
    mipmapCount: 2,
    hasAlpha,
    width,
    height, 
  }, [result.buffer])
}

function webpDecode(data, callback) {
  const { imageBuffer, width, height } = data

  let byteLength = imageBuffer.byteLength
  let srcArray = heapArrays[byteLength]
  if (!srcArray) {
    console.log('Texcoder: allocating new SRC heap space', byteLength)
    srcArray = heapArrays[byteLength] = array2Heap(tcoder, Uint8Array, byteLength)
  }
  if (srcArray.inUse) throw new Error('Array in use')
  srcArray.inUse = true
  srcArray.data.set(imageBuffer)

  const dstSize = width * height * 4
  let dstArray = array2Heap(tcoder, Uint8Array, dstSize)

  var time = Date.now()
  console.log('Texcoder: webpDecode')
  cWebpDecode(dstArray.offset, srcArray.offset, byteLength)
  console.log('Texcoder: webpDecode time', Date.now() - time)
  srcArray.inUse = false

  const result = new Uint8Array(dstArray.data)
  callback({
    data: result
  }, [result.buffer])
}
