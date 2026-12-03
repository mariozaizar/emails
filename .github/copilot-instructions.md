# GitHub Copilot Instructions

These instructions guide GitHub Copilot (Workspace, IDE chat, code completion, and PR reviews) for `mariozaizar/emails`, a centralized `.eml` test fixture corpus shared across `email.sublime-syntax`, `eml-tmLanguage`, and `language-eml`.

For complete operational details, verification commands, and architectural constraints, refer to [AGENTS.md](../AGENTS.md).

---

## Key Conventions

1. **Sanitized, Raw `.eml` Fixtures**:
   - Never include real PII, personal email addresses, credentials, or live newsletter tracking/unsubscribe URLs in `.eml` files. Use `example.com` and RFC 5737 / `2001:db8::/32` documentation ranges.
   - Do not add editor-specific inline syntax test annotations (e.g., `syntax_test_*` comments); those belong in the consuming editor repositories.
   - Preserve raw `CRLF`/`LF` line endings in `.eml` files (`*.eml -text` in `.gitattributes`).

2. **Categorization & Manifest Synchronization**:
   - Place fixtures under `emails/<category>/` (`attachments`, `basic`, `encodings`, `formats`, `headers`, `multipart`, `reports`) using descriptive `snake_case` filenames (supported extensions: `.eml`, `.msg`, `.mbx`, `.mbox`, `.mboxz`).
   - Register every `.eml` file in alphabetical order by `id` in `manifest.json` and run `npm run validate` to verify sync.

3. **Zero-Dependency Tooling**:
   - Keep `index.js` and `scripts/validate.js` strictly zero-dependency (Node.js built-ins only), with 2-space indentation and Unix `LF` line endings.

4. **PR & Versioning Guidelines**:
   - Never push commits directly to `master` or merge PRs; merging is reserved for human maintainers.
   - Keep `manifest.json`, `package.json`, and `CHANGELOG.md` versions synchronized (adding fixtures = minor; modifying/renaming/removing existing fixtures = major). Merging a new version heading in `CHANGELOG.md` to `master` automatically triggers `.github/workflows/release.yml`.
