#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const manifestPath = path.join(rootDir, 'manifest.json');
const pkgPath = path.join(rootDir, 'package.json');

const SUPPORTED_EXTENSIONS = new Set(['.eml', '.msg', '.mbx', '.mbox', '.mboxz']);
const errors = [];

function walkEmailFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkEmailFiles(abs, out);
    } else if (SUPPORTED_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      out.push(path.relative(rootDir, abs).split(path.sep).join('/'));
    }
  }
  return out;
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

if (manifest.version !== pkg.version) {
  errors.push(
    `Version mismatch: manifest.json (${manifest.version}) !== package.json (${pkg.version})`
  );
}

const validCategories = new Set(manifest.categories || []);
const emailsDir = path.join(rootDir, manifest.directory || 'emails');
if (!fs.existsSync(emailsDir)) {
  errors.push(`Fixtures directory does not exist: ${manifest.directory}`);
}

const seenIds = new Set();
const seenPaths = new Set();

for (const fixture of manifest.fixtures || []) {
  if (
    !fixture.id ||
    !fixture.category ||
    !fixture.path ||
    !fixture.description ||
    !Array.isArray(fixture.tags)
  ) {
    errors.push(`Fixture entry is missing required fields: ${JSON.stringify(fixture)}`);
    continue;
  }

  if (validCategories.size > 0 && !validCategories.has(fixture.category)) {
    errors.push(`Unknown category "${fixture.category}" for fixture: ${fixture.id}`);
  }

  const ext = path.extname(fixture.path).toLowerCase();
  if (!SUPPORTED_EXTENSIONS.has(ext)) {
    errors.push(`Unsupported fixture extension "${ext}" for fixture: ${fixture.id}`);
  }

  if (seenIds.has(fixture.id)) {
    errors.push(`Duplicate fixture id in manifest.json: ${fixture.id}`);
  }
  seenIds.add(fixture.id);

  if (seenPaths.has(fixture.path)) {
    errors.push(`Duplicate fixture path in manifest.json: ${fixture.path}`);
  }
  seenPaths.add(fixture.path);

  const absPath = path.join(rootDir, fixture.path);
  if (!fs.existsSync(absPath)) {
    errors.push(`Missing fixture file referenced in manifest.json: ${fixture.path}`);
    continue;
  }

  const stats = fs.statSync(absPath);
  if (stats.size === 0) {
    errors.push(`Fixture file is empty: ${fixture.path}`);
  }
}

if (fs.existsSync(emailsDir)) {
  const diskFiles = walkEmailFiles(emailsDir).sort();

  for (const relPath of diskFiles) {
    if (!seenPaths.has(relPath)) {
      errors.push(`Unregistered fixture on disk (missing from manifest.json): ${relPath}`);
    }
  }
}

if (errors.length > 0) {
  console.error('Fixture validation failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(
  `Validated ${seenPaths.size} email fixtures across ${validCategories.size} categories in ${manifest.directory}/ (v${manifest.version}).`
);
