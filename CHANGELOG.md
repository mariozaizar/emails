# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [3.0.0] - 2026-12-26

### Changed
- **Minimum 48×48 Base64 Image Fixtures**: Upgraded all undersized synthetic Base64 image attachments (`1×1`, `2×2`, `16×16`, and `33×65`) to clearly visible `48×48` images so hover previews and rendered attachments are easy to inspect:
  - **`emails/attachments/image_formats.eml`**: Replaced `sample.png` (`16×16`), `sample.jpg` (`1×1`), `sample.gif` (`16×16`), `sample.webp` (`33×65`), and `sample.bmp` (`2×2`) with `48×48` images.
  - **`emails/attachments/structured_data_attachments.eml`**: Upgraded `badge.svg` from `16×16` to `48×48`.
  - **`emails/basic/non_multipart_image.eml`**: Replaced `red-dot.png` (`1×1`) with a `48×48` PNG.
  - **`emails/encodings/base64_decode.eml`**: Replaced `sample_logo.png` (`1×1`) with a `48×48` PNG.
  - **`emails/multipart/basic_multipart.eml`**: Replaced `logo.gif` (`150×35` transparent GIF) with a high-contrast `150×48` `GIF89a` banner.
  - **`emails/multipart/nested_multipart.eml`**: Replaced `logo.png` (`1×1`) with a `48×48` PNG.

## [2.1.0] - 2026-12-10

### Added
- **Multi-Recipient Postfix DSN Fixture (`emails/reports/delivery_status_multi_recipient.eml`)**: Added a `multipart/report` (`report-type=delivery-status`) bounce fixture with three per-recipient blocks covering `failed` (`5.1.1`), `delayed` (`4.4.1` with `Will-Retry-Until`), and `relayed` (`2.0.0`) actions, full RFC 3464 fields (`Original-Envelope-Id`, `Received-From-MTA`, `Original-Recipient`, `Final-Log-ID`), and `text/rfc822-headers` ([#7](https://github.com/mariozaizar/emails/pull/7)).
- **Soft Bounce / Delivery Delay Fixture (`emails/reports/delivery_status_delayed.eml`)**: Added a transient delivery delay warning DSN (`Action: delayed`, `Status: 4.4.1`, `Will-Retry-Until`) with `message/delivery-status` and `text/rfc822-headers` ([#7](https://github.com/mariozaizar/emails/pull/7)).
- **Policy & Quota Rejection DSN Fixture (`emails/reports/delivery_status_policy_reject.eml`)**: Added a hard bounce DSN covering DMARC/authentication policy rejection (`5.7.26`) and mailbox quota exceeded (`5.2.2`), with a `multipart/alternative` notice, IPv6 `Remote-MTA`, `DKIM-Signature`/`Authentication-Results`, and an embedded `message/rfc822` original message ([#7](https://github.com/mariozaizar/emails/pull/7)).

## [2.0.0] - 2026-12-10

### Changed
- **Realistic & Chronological `Received` Header Timestamps** ([#6](https://github.com/mariozaizar/emails/pull/6)):
  - **`emails/headers/received_headers.eml`**: Fixed the `-8 hour` UTC/PST timezone mismatch on hop 2 (`12:30:10 +0000` -> `20:30:02 +0000`) and adjusted subsequent hops (`12:30:06 -0800`, `12:30:08 -0800`) so the 4-hop trace progresses chronologically over 18 seconds with zero negative deltas.
  - **`emails/headers/addresses.eml`**: Added RFC 5322 trailing timestamps (`07:28:01 -0400`, `07:28:03 -0400`) to both `Received` headers so delivery reports compute a realistic 3-second total delivery time.
  - **`emails/multipart/amp_html.eml`, `emails/reports/delivery_status_bounce.eml`, `emails/multipart/forwarded_email.eml`, & `emails/multipart/multipart_8bit_html.eml`**: Spaced same-second (`0s`) `Received` / `X-Received` hops (and embedded `message/rfc822` hops in `delivery_status_bounce.eml`) so every hop has at least 1 second of elapsed transit time.
  - **`emails/formats/mailbox_archive.mbx` & `emails/formats/unix_mailbox.mbox`**: Corrected day-of-week labels (`Mon` -> `Tue` for `01 Dec 2026`, `Tue` -> `Wed` for `02 Dec 2026`) on `From ` envelopes, `Received`, and `Date` headers.

### Added
- **Validator `Received` Timestamp Checks (`scripts/validate.js`)**: Added zero-dependency validation ensuring every `Received` / `X-Received` header includes a parseable RFC 5322 timestamp and progresses chronologically without negative hop deltas ([#6](https://github.com/mariozaizar/emails/pull/6)).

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

[Unreleased]: https://github.com/mariozaizar/emails/compare/v3.0.0...HEAD
[3.0.0]: https://github.com/mariozaizar/emails/compare/v2.1.0...v3.0.0
[2.1.0]: https://github.com/mariozaizar/emails/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/mariozaizar/emails/compare/v1.3.0...v2.0.0
[1.3.0]: https://github.com/mariozaizar/emails/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/mariozaizar/emails/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/mariozaizar/emails/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/mariozaizar/emails/releases/tag/v1.0.0
