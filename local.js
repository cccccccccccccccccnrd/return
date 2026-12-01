'use strict'

const fs = require('node:fs')
const path = require('node:path')
const express = require('express')

// Snapshot mode deliberately does not load .env, MongoDB, or the tracker/bot clients.
const snapshot = fs.readFileSync(path.join(__dirname, 'dump.json'), 'utf8')
const { devices } = JSON.parse(snapshot)
if (!devices || typeof devices !== 'object' || Array.isArray(devices)) {
  throw new Error('dump.json does not contain a tracker snapshot')
}

const app = express()
app.disable('x-powered-by')
app.get('/healthz', (req, res) => res.sendStatus(204))
app.get('/api', (req, res) => {
  res.set('Cache-Control', 'no-store').type('json').send(snapshot)
})
app.use('/opencall', express.static(path.join(__dirname, 'opencall')))
app.use('/', express.static(path.join(__dirname, 'return')))

app.listen(2224, process.env.LISTEN_HOST || '127.0.0.1', () => {
  console.log(`Return snapshot loaded (${Object.keys(devices).length} devices)`)
})
