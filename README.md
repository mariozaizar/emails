# Emails

Centralized, sanitized `.eml` email fixtures by [@mariozaizar](https://about.me/mariozaizar), maintained as a single source of truth for email syntax highlighters, parsers, and tooling.

All 36 raw email fixtures (`.eml`, `.msg`, `.mbx`, `.mbox`, `.mboxz`) are organized by category under [`emails/`](emails/) and indexed with descriptions, tags, categories, and RFC references in [`manifest.json`](manifest.json).

## Consumers

This fixture corpus is shared across the following email packages (and designed to support additional editors and parsers in the future):

- [**email-language-server**](https://github.com/mariozaizar/email-language-server): Editor-agnostic LSP and MCP server for raw email files.
- [**tree-sitter-email**](https://github.com/mariozaizar/tree-sitter-email): Linear-time Tree-sitter grammar and Wasm-compatible C external scanner for email files.
- [**vscode-email**](https://github.com/mariozaizar/vscode-email): Email (`.eml`, `.mbox`, `.mbx`, `.mboxz`, `.msg`) extension for Visual Studio Code and Open VSX.
- [**email.sublime-syntax**](https://github.com/mariozaizar/email.sublime-syntax): Email (`.eml`) syntax highlighting and inspection package for Sublime Text 4 and `bat`.
- [**eml-tmLanguage**](https://github.com/mariozaizar/eml-tmLanguage): TextMate grammar (`.tmLanguage`) for `.eml` files (Sublime Text 3 and TextMate 2).
- [**language-eml**](https://github.com/mariozaizar/language-eml): Email (`.eml`) language grammar and viewer package for Pulsar and Atom.

## Directory Structure

```text
emails/
├── attachments/  # Binary & embedded text attachments (PNG, JPEG, GIF, WebP, BMP, SVG, XML, JSON, calendar, diff, message/rfc822)
├── basic/        # Basic MIME & single-part plain, HTML, quoted-printable HTML, and image emails
├── encodings/    # Base64, Quoted-Printable, RFC 2047 encoded-words, and non-UTF-8 charsets (windows-1251, etc.)
├── formats/      # Additional email & mailbox formats (.msg, .mbx, .mbox, .mboxz)
├── headers/      # IPv4/IPv6 addresses, Received chains, and folded headers
├── multipart/    # Multipart alternative/mixed/related, nested boundaries, forwarded emails, 7bit/8bit, and AMP HTML
└── reports/      # Delivery Status Notifications (multipart/report bounces)
```

## Usage

### 1. Git Submodule (Recommended for polyglot / IDE repos)

```bash
git submodule add https://github.com/mariozaizar/emails.git test/fixtures/emails
```

Pin to a specific release tag:

```bash
cd test/fixtures/emails && git checkout v1.0.0
```

In GitHub Actions, enable submodules on checkout:

```yaml
- uses: actions/checkout@v4
  with:
    submodules: true
```

### 2. npm Dev Dependency (Node / JS / TS repos)

```bash
npm install -D github:mariozaizar/emails#v1.0.0
```

```js
const { emailsDir, fixtures, getEmailPath, getByTag, getByCategory } = require('@mariozaizar/emails');

const bouncePath = getEmailPath('delivery_status_bounce');
const multipartFixtures = getByTag('multipart');
const encodingFixtures = getByCategory('encodings');
```

### 3. Versioned GitHub Release Archive

Every `v*` tag automatically publishes an `emails-vX.Y.Z.tar.gz` archive and `SHA256SUMS.txt` on the [Releases](https://github.com/mariozaizar/emails/releases) page.

## Versioning Policy

Fixtures follow [Semantic Versioning](https://semver.org/) so downstream test suites stay reproducible:

- **Patch (`v1.0.x`)**: Documentation, scripts, or metadata updates only.
- **Minor (`v1.x.0`)**: Adding new `.eml` fixtures (non-breaking).
- **Major (`vX.0.0`)**: Modifying, renaming, or removing existing `.eml` fixtures.

## Development & Contributing

Validate that `manifest.json`, `package.json`, and `emails/**/*.eml` are in sync:

```bash
npm run validate
```

See [CONTRIBUTING.md](CONTRIBUTING.md), [RELEASE.md](RELEASE.md), [CHANGELOG.md](CHANGELOG.md), [SECURITY.md](SECURITY.md), [ACCESSIBILITY.md](ACCESSIBILITY.md), and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for guidelines and policies.

## Email References

- Timestamps & Message Format: [RFC 5322](https://datatracker.ietf.org/doc/html/rfc5322#section-3.3)
- MIME Parts & Encodings: [RFC 2045](https://datatracker.ietf.org/doc/html/rfc2045), [RFC 2046](https://datatracker.ietf.org/doc/html/rfc2046), [RFC 2047](https://datatracker.ietf.org/doc/html/rfc2047)
- Delivery Status Notifications: [RFC 3464](https://datatracker.ietf.org/doc/html/rfc3464), [RFC 6522](https://datatracker.ietf.org/doc/html/rfc6522)

## License

MIT — see [LICENSE.md](LICENSE.md).
