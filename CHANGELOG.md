# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.3.0] - 2026-12-09

### Added
- **Forwarded Email Fixture (`emails/multipart/forwarded_email.eml`)**: Added a realistic `multipart/alternative` forwarded (`Fwd:`) email fixture with added forwarder commentary above the inline forwarded message in both Quoted-Printable UTF-8 `text/plain` and `text/html` parts, including `References`, `In-Reply-To`, `DKIM-Signature`, `Authentication-Results`, and `Received` headers ([#5](https://github.com/mariozaizar/emails/pull/5)).

## [1.2.0] - 2026-12-05

### Added
- **Structured Data Attachments Fixture (`emails/attachments/structured_data_attachments.eml`)**: Added a `multipart/mixed` fixture containing plain `application/xml`, plain `application/json`, and Base64-encoded `image/svg+xml` attachments for testing embedded syntax routing and Base64 precedence ([#4](https://github.com/mariozaizar/emails/pull/4)).

## [1.1.0] - 2026-12-04

### Added
- **CJK Encoded-Words Fixture (`emails/encodings/encoded_words_cjk.eml`)**: Added a multipart/alternative fixture with a Base64 UTF-8 encoded-word display name, a `Subject` folded across three Base64 encoded-words, and Quoted-Printable UTF-8 Chinese `text/plain` and `text/html` parts with soft line breaks. Adapted from `language-eml`'s legacy `spec/fixtures/encoded_words.eml`, with its original spam content replaced by benign synthetic text ([#3](https://github.com/mariozaizar/emails/pull/3)).

## [1.0.0] - 2026-12-02

Initial versioned release of `mariozaizar/emails` as a centralized, sanitized email fixture corpus shared across syntax highlighters and parsers ([#1](https://github.com/mariozaizar/emails/pull/1)).

### Added
- **Categorized Multi-Format Fixture Corpus**: Consolidated and deduplicated 30 fixtures (`.eml`, `.msg`, `.mbx`, `.mbox`, `.mboxz`) organized by category under `emails/`.
- **Manifest & Node.js Helpers**: Added `manifest.json`, `package.json`, and zero-dependency `index.js` helpers to query fixtures by ID, tag, category, or extension.
- **Validation & Automated Releases**: Added `scripts/validate.js` and GitHub Actions workflows for PR validation and automated SemVer GitHub Releases (with tarball and checksums) on merge to `master`.
- **Documentation & Governance**: Added consumer usage guides, contributing/release/security/accessibility/agent docs, issue & PR templates, and a repository social preview banner.

### Changed
- Moved fixtures from `eml/` to `emails/` with consistent `snake_case` filenames and `.gitattributes` rules to preserve raw line endings.
- Sanitized all legacy fixtures to remove personal emails, real names, and tracking/unsubscribe tokens.

### Removed
- Removed duplicate, spam, and phishing fixtures superseded by clean synthetic samples.

[Unreleased]: https://github.com/mariozaizar/emails/compare/v1.3.0...HEAD
[1.3.0]: https://github.com/mariozaizar/emails/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/mariozaizar/emails/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/mariozaizar/emails/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/mariozaizar/emails/releases/tag/v1.0.0
