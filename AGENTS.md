# AGENTS.md

This document provides operational context, technical constraints, verification protocols, and contribution rules for AI coding agents (such as GitHub Copilot, Claude Code, Cursor, Windsurf, Aider, Codex, and Antigravity) working in this repository.

---

## 1. Project Overview

`mariozaizar/emails` is a centralized, sanitized, and versioned `.eml` test fixture corpus shared as a single source of truth across email syntax highlighters and parsers, including:

- [`email.sublime-syntax`](https://github.com/mariozaizar/email.sublime-syntax) (Sublime Text 4 & `bat`)
- [`eml-tmLanguage`](https://github.com/mariozaizar/eml-tmLanguage) (Sublime Text 3 & TextMate 2)
- [`language-eml`](https://github.com/mariozaizar/language-eml) (Pulsar / Atom)

### Key Components

- **`emails/<category>/*`**: Categorized raw email fixtures (`.eml`, `.msg`, `.mbx`, `.mbox`, `.mboxz`) across `attachments/`, `basic/`, `encodings/`, `formats/`, `headers/`, `multipart/`, and `reports/`.
- **`manifest.json`**: Machine-readable fixture catalog with `version`, `directory`, `categories`, and per-fixture `id`, `category`, `path`, `description`, `tags`, and `rfcs`.
- **`package.json` & `index.js`**: Zero-dependency Node.js entry point exporting `rootDir`, `emailsDir`, `manifest`, `categories`, `fixtures`, `getEmailPath()`, `getByTag()`, and `getByCategory()`.
- **`scripts/validate.js`**: Zero-dependency validator verifying `manifest.json`, `package.json`, categories, and every `.eml` file under `emails/`.
- **`.gitattributes` & `.editorconfig`**: Enforce `*.eml -text` so Git and editors never corrupt RFC 5322 `CRLF` line endings or raw MIME boundaries.
- **`.github/workflows/ci.yml` & `release.yml`**: Validate fixtures on every PR/push and automatically tag + publish GitHub Releases with `emails-vX.Y.Z.tar.gz` and `SHA256SUMS.txt` on merge to `master`.

---

## 2. Technical Guidelines & Constraints for Agents

### Fixture Sanitization & Hygiene
- **Zero PII or Secrets**: Never commit real personal email addresses, real names, credentials, private tokens, or live newsletter tracking/unsubscribe URLs. Use RFC-reserved domains (`example.com`, `example.org`) and documentation IP ranges (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`, `2001:db8::/32`).
- **No Editor-Specific Assertions**: Keep raw `.eml` corpus files free of editor-specific inline syntax test comments (e.g., Sublime `syntax_test_*` markers); those belong in each consumer repository.
- **Preserve Line Endings**: Do not normalize `CRLF` (`\r\n`) to `LF` inside `.eml` files unless intentionally fixing a synthetic fixture; `.gitattributes` marks `*.eml -text`.
- **Naming & Categorization**: Use descriptive `snake_case` filenames (e.g., `multipart_8bit_html.eml`) placed in the appropriate `emails/<category>/` directory, and register every fixture in alphabetical order by `id` in `manifest.json`.

### Zero External Runtime Dependencies
- Keep `index.js` and `scripts/validate.js` strictly zero-dependency (Node.js built-ins only) so the package stays lightweight for all consumers.

### Formatting
- **JS, JSON, YAML, Markdown**: 2-space indentation, UTF-8, Unix `LF` line endings (enforced by `.editorconfig`).
- **`.eml` files**: Preserve exact raw bytes, trailing whitespace, and `CRLF`/`LF` boundaries.

---

## 3. Verification & Validation Commands

After adding, moving, or modifying any fixture, metadata, or script, run:

```bash
npm run validate
```

Also verify `index.js` resolves all fixture paths cleanly:

```bash
node -e "const api = require('./index.js'); console.log(api.fixtures.length, api.categories);"
```

---

## 4. Pull Request & Contribution Rules

- **AI Contribution Policy**: All AI-assisted contributions must follow [AI_POLICY.md](AI_POLICY.md) (human accountability, local verification, human communication, and no unattended bot submissions).
- **Branch Protection & Direct Pushes**: AI agents must **never** push commits directly to the default branch (`master` or `main`). All work must be developed on a dedicated feature or topic branch and submitted via a Pull Request.
- **No Self-Merging**: AI agents must **never** merge Pull Requests into the default branch (`master` or `main`). PR reviews, approvals, and merging are strictly reserved for human maintainers, as merging to `master` automatically triggers `.github/workflows/release.yml` to tag and publish the release.
- **Changelog & Full Release Preparation**:
  - Stage the proposed version in `manifest.json`, `package.json`, and `CHANGELOG.md` (with today's date in `YYYY-MM-DD`), document all added/changed/removed items under standard subheadings with PR links, and update the comparison links at the bottom of `CHANGELOG.md`.
  - Respect SemVer: adding fixtures is a **minor** bump; modifying, renaming, or removing existing fixtures is a **major** bump.
- **Security & Privacy**: Never file public issues or PRs for exposed PII or security issues. Refer to `SECURITY.md` for private disclosure via GitHub Security Advisories.
