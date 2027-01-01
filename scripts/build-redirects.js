#!/usr/bin/env node
// Build a standalone set of pages for the former site's host, outside this project.
// Never write into an existing directory or derive a destination from a visitor's input.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {URL} = require('node:url');

function build(directory, target) {
  const destination = new URL(target);
  if (destination.protocol !== 'https:' || !destination.pathname.endsWith('/') ||
      destination.search || destination.hash || destination.username || destination.password) {
    throw new Error('Provide the HTTPS base URL of the new site with a trailing slash.');
  }
  const root = path.resolve(__dirname, '..');
  const routes = fs.readdirSync(root).filter(name =>
    fs.existsSync(path.join(root, name, 'lessons.js'))).map(name => name + '/');
  fs.mkdirSync(directory);
  for (const route of ['', 'news-archive.html', ...routes]) {
    const url = new URL(route, destination).href;
    const file = path.join(directory, route.endsWith('.html') ? route : route+'index.html');
    fs.mkdirSync(path.dirname(file), {recursive:true});
    const safe = url.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
    fs.writeFileSync(file, `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Guide moved · Agents, Layer by Layer</title>
<link rel="canonical" href="${safe}">
<p>Continue to <a href="${safe}">Agents, Layer by Layer</a>.</p>
<script>
const target = new URL(document.querySelector('a').href);
target.search = location.search;
target.hash = location.hash;
location.replace(target.href);
</script></html>\n`, {flag:'wx'});
  }
}

if (require.main === module) {
  if (!process.argv[2]) throw new Error('Provide a new output directory on the former host.');
  build(process.argv[2], process.argv[3] || 'https://jk1224-23.github.io/agents-layer-by-layer/');
}
module.exports = build;
