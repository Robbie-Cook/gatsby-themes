"use strict"
const real = require("glob-real")
const { EventEmitter } = require("events")

function norm(opts) {
  if (!opts) return {}
  const o = Object.assign({}, opts)
  if (o.nodir) o.nodir = true
  delete o.silent; delete o.strict; delete o.nosort; delete o.stat; delete o.cache
  delete o.statCache; delete o.symlinks; delete o.realpathCache
  return o
}

function glob(pattern, opts, cb) {
  if (typeof opts === "function") { cb = opts; opts = {} }
  const em = new EventEmitter()
  const p = real.glob(pattern, norm(opts))
  p.then(
    (res) => { if (cb) cb(null, res); em.emit("end", res) },
    (err) => { if (cb) cb(err); else em.emit("error", err) }
  )
  em.abort = () => {}
  return em
}
glob.sync = (pattern, opts) => real.globSync(pattern, norm(opts))
glob.hasMagic = (pattern, opts) => real.hasMagic(pattern, opts)
glob.Glob = real.Glob
glob.glob = real.glob
glob.globSync = real.globSync
glob.globStream = real.globStream
glob.globStreamSync = real.globStreamSync
glob.iterate = real.iterate
glob.iterateSync = real.iterateSync
glob.stream = real.stream
glob.streamSync = real.streamSync
glob.escape = real.escape
glob.unescape = real.unescape
glob.globIterate = real.globIterate
glob.globIterateSync = real.globIterateSync
glob.default = glob
module.exports = glob
