'use strict';

const path = require('path');
const manifest = require('./manifest.json');

const rootDir = __dirname;
const emailsDir = path.join(rootDir, manifest.directory);
const supportedExtensions = ['.eml', '.msg', '.mbx', '.mbox', '.mboxz'];

/**
 * Resolve the absolute path to a fixture by id, filename, or relative path.
 * @param {string} idOrPath
 * @returns {string}
 */
function getEmailPath(idOrPath) {
  const ext = path.extname(idOrPath).toLowerCase();
  const normalized = supportedExtensions.includes(ext)
    ? idOrPath.slice(0, -ext.length)
    : idOrPath;

  const match = manifest.fixtures.find(
    (fixture) =>
      fixture.id === normalized ||
      fixture.path === idOrPath ||
      path.posix.basename(fixture.path) === idOrPath
  );

  if (!match) {
    throw new Error(`Unknown email fixture: ${idOrPath}`);
  }

  return path.join(rootDir, match.path);
}

/**
 * Return fixtures matching a given tag.
 * @param {string} tag
 */
function getByTag(tag) {
  return manifest.fixtures.filter((fixture) => fixture.tags.includes(tag));
}

/**
 * Return fixtures belonging to a given category directory.
 * @param {string} category
 */
function getByCategory(category) {
  return manifest.fixtures.filter((fixture) => fixture.category === category);
}

/**
 * Return fixtures matching a given file extension (e.g. 'eml', '.msg', 'mbx').
 * @param {string} extension
 */
function getByExtension(extension) {
  const normalized = extension.startsWith('.')
    ? extension.toLowerCase()
    : `.${extension.toLowerCase()}`;
  return manifest.fixtures.filter(
    (fixture) => path.posix.extname(fixture.path).toLowerCase() === normalized
  );
}

module.exports = {
  rootDir,
  emailsDir,
  supportedExtensions,
  manifest,
  categories: manifest.categories,
  fixtures: manifest.fixtures,
  getEmailPath,
  getByTag,
  getByCategory,
  getByExtension,
};
