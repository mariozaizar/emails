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

function validateReceivedTimestamps(relPath, absPath) {
  const raw = fs.readFileSync(absPath, 'utf8');
  const isMbox = /\.(mbox|mbx|mboxz)$/i.test(relPath);
  const messages = isMbox ? raw.split(/\r?\n(?=From \S)/) : [raw];

  messages.forEach((msg, msgIdx) => {
    const sep = msg.includes('\r\n\r\n') ? '\r\n\r\n' : '\n\n';
    const headerBlock = msg.split(sep)[0];
    const unfolded = [];
    for (const line of headerBlock.split(/\r?\n/)) {
      if (/^[ \t]/.test(line) && unfolded.length > 0) {
        unfolded[unfolded.length - 1] += ' ' + line.trim();
      } else {
        unfolded.push(line);
      }
    }

    const label = isMbox ? `${relPath} [message ${msgIdx + 1}]` : relPath;
    const recHeaders = unfolded.filter((h) => /^(X-)?Received:/i.test(h));
    if (recHeaders.length === 0) return;

    const parsed = [];
    recHeaders.forEach((hdr, i) => {
      const semiIdx = hdr.lastIndexOf(';');
      if (semiIdx === -1) {
        errors.push(`${label}: Received header #${i + 1} is missing a trailing timestamp`);
        return;
      }
      const dateStr = hdr.slice(semiIdx + 1).trim();
      const ms = Date.parse(dateStr);
      if (Number.isNaN(ms)) {
        errors.push(`${label}: Received header #${i + 1} has an unparseable timestamp "${dateStr}"`);
        return;
      }
      parsed.push({ index: i + 1, dateStr, ms });
    });

    for (let i = 0; i < parsed.length - 1; i++) {
      const newer = parsed[i];
      const older = parsed[i + 1];
      if (newer.ms - older.ms < 1000) {
        const diffSec = (newer.ms - older.ms) / 1000;
        errors.push(
          `${label}: Received header #${newer.index} (${newer.dateStr}) must be at least 1s after #${older.index} (${older.dateStr}), got ${diffSec}s`
        );
      }
    }

    const dateHdr = unfolded.find((h) => /^Date:/i.test(h));
    if (dateHdr && parsed.length > 0) {
      const dateMs = Date.parse(dateHdr.replace(/^Date:\s*/i, '').trim());
      const earliestRec = parsed[parsed.length - 1];
      if (!Number.isNaN(dateMs) && earliestRec.ms - dateMs < 1000) {
        const diffSec = (earliestRec.ms - dateMs) / 1000;
        errors.push(
          `${label}: Earliest Received timestamp (${earliestRec.dateStr}) must be at least 1s after Date header, got ${diffSec}s`
        );
      }
    }
  });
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
    continue;
  }

  validateReceivedTimestamps(fixture.path, absPath);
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
