# Security Policy

The maintainers of `mariozaizar/emails` take the security and privacy of this project seriously. This document outlines our supported versions, vulnerability scope, and coordinated disclosure process.

---

## Supported Versions

Security fixes and regular updates are provided for the latest release line.

| Version | Supported          | Notes                                     |
| ------- | ------------------ | ----------------------------------------- |
| `1.x`   | :white_check_mark: | Current active release line               |
| `0.x`   | :x:                | Legacy pre-1.0 releases (no new updates)  |

---

## Reporting a Vulnerability

**Please do not report security vulnerabilities or exposed PII via public GitHub issues, discussions, or pull requests.**

Please submit reports confidentially through GitHub's [Private Vulnerability Reporting](https://github.com/mariozaizar/emails/security/advisories/new):

1. Navigate to the **Security** tab of the repository on GitHub.
2. Select **Advisories** from the left-hand menu.
3. Click **Report a vulnerability** to open a private disclosure draft.

---

## Scope

### In Scope
- Unsanitized personal information (PII), real credentials, or private tokens accidentally included in `.eml` fixtures
- Malicious or harmful payloads embedded in fixture attachments or HTML bodies
- Path traversal or unsafe file access in `index.js` or `scripts/validate.js`
- Supply-chain or permission issues in repository GitHub Actions workflows

### Out of Scope
- Vulnerabilities in downstream email clients, editors, or syntax-highlighting consumers (please report those directly in the respective repository)

---

## What to Include in Your Report

To help us reproduce and resolve the issue quickly, please include:

- **Type of issue**: e.g., exposed PII in fixture, malicious attachment payload, helper script bug, or workflow issue.
- **Affected file(s)**: The exact path(s) in `emails/` or repository tooling.
- **Impact**: A brief description of the privacy or security impact.
- **Suggested Fix**: Any proposed sanitization or patch, if known.

---

## Response Process & Coordinated Disclosure

1. **Initial Acknowledgment**: We will acknowledge receipt of your report within **48 hours**.
2. **Investigation & Triage**: We will validate the report, assess severity, and share an initial response within **5 business days**.
3. **Remediation**: Confirmed issues are fixed in a private security advisory branch (and sensitive fixture data is removed).
4. **Coordinated Disclosure**: We follow a standard **90-day** coordinated disclosure window. Once a fix is released, we will publish a GitHub Security Advisory crediting the reporter unless anonymity is requested.

---

## Safe Harbor

We support good-faith security research conducted in accordance with this policy. If you make a genuine effort to avoid privacy violations, data destruction, and service disruption while reporting issues responsibly, we will not pursue legal action against you for your research on this repository.
