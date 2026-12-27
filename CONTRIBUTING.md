# Contributing to Emails

Thank you for your interest in contributing to `mariozaizar/emails`! This repository serves as a shared `.eml` fixture corpus for email syntax highlighters, parsers, and tooling.

Please note that this project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## AI Contribution Policy

AI-assisted contributions are welcome when backed by human review, local verification, and human communication; unattended automated pull requests are not permitted. See [AI_POLICY.md](AI_POLICY.md) and [AGENTS.md](AGENTS.md) for details.

## Adding a New `.eml` Fixture

1. **Sanitize all personal data**:
   - Replace real names, email addresses, internal hostnames, IP addresses, tracking tokens, and secrets with RFC-reserved examples (e.g., `example.com`, `example.org`, `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`, `2001:db8::/32`).
2. **Keep it focused**:
   - Prefer minimal, well-scoped `.eml` samples that exercise a specific RFC feature, encoding, header pattern, or MIME structure.
   - Do not include editor-specific inline test annotations (e.g., Sublime `syntax_test_*` comments); those belong in the respective consumer repository.
3. **Preserve raw line endings**:
   - `.gitattributes` sets `*.eml -text` so Git preserves exact bytes and RFC 5322 `CRLF` line endings.
4. **Register the fixture in `manifest.json`**:
   - Add an entry in alphabetical order by `id` with `id`, `path`, `description`, `tags`, and relevant `rfcs`.
5. **Validate locally**:
   ```bash
   npm run validate
   ```

## Versioning & Breaking Changes

Because downstream test suites pin this repository, we follow [Semantic Versioning](https://semver.org/):

- **Patch (`v1.0.x`)**: Documentation, scripts, or metadata updates only.
- **Minor (`v1.x.0`)**: Adding new `.eml` fixtures (non-breaking for existing consumers).
- **Major (`vX.0.0`)**: Modifying, renaming, or deleting existing `.eml` fixtures.

Avoid modifying existing `.eml` files unless fixing an error (such as removing PII) or intentionally preparing a major release.

## Pull Request Checklist

- All new `.eml` fixtures are sanitized and free of PII/secrets.
- `manifest.json` is updated and `npm run validate` passes.
- `CHANGELOG.md` is updated under `[Unreleased]` when appropriate.
