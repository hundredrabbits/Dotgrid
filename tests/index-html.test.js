'use strict'

const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const test = require('node:test')

const root = path.join(__dirname, '..')

function read (file) {
  return fs.readFileSync(path.join(root, file), 'utf8')
}

test('index.html has one html start tag with lang attribute', () => {
  const html = read('index.html')
  const starts = html.match(/<html\b/gi) || []
  assert.equal(starts.length, 1)
  assert.match(html, /^<!DOCTYPE html>\r?\n<html lang="en">\r?\n  <head>/)
  assert.equal(/<html>\s*$/im.test(html), false)
})

test('build templates have one html start tag per page', () => {
  const build = read('scripts/lib/build.js')
  const starts = build.match(/<html\b/gi) || []
  assert.equal(starts.length, 2)
  assert.equal((build.match(/<html lang="en">/g) || []).length, 2)
  assert.equal(/<html>\s*$/im.test(build), false)
})
