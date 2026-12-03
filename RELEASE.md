# Release Process

This repository follows [Semantic Versioning (SemVer)](https://semver.org/). Releases are tagged and published automatically to GitHub Releases upon merging into `master`.

---

## Versioning Policy for Fixtures

Because downstream test suites pin this corpus, treat existing `.eml` files as a public contract:

- **Patch (`X.Y.Z`)**: Documentation, CI, scripts, or metadata updates only.
- **Minor (`X.Y.0`)**: Adding new `.eml` fixtures (non-breaking for existing consumers).
- **Major (`X.0.0`)**: Modifying, renaming, or deleting existing `.eml` fixtures.

---

## External Pull Requests

1. **Merge Cleanly**: Review and merge external PRs directly into `master` without asking contributors to edit `CHANGELOG.md` or version files.
2. **Curate the Release**: Follow up with a release preparation PR that updates `manifest.json`, `package.json`, and `CHANGELOG.md` (with contributor credit).

---

## Pre-Release Checklist

1. **Bump Version**: Update `"version"` in both `manifest.json` and `package.json` to `X.Y.Z`.
2. **Update `CHANGELOG.md`**: Move unreleased entries into a new `## [X.Y.Z] - YYYY-MM-DD` section and update the comparison links at the bottom.
3. **Verify Checks**: Run `npm run validate` locally and confirm all CI checks pass.
4. **Merge to `master`**: Merging the PR triggers the release automatically.

---

## Automated Release

When a PR introducing a new version heading in `CHANGELOG.md` is merged into `master`, `.github/workflows/release.yml` automatically:

- Detects the new version and confirms no matching `vX.Y.Z` tag exists yet.
- Runs `npm run validate` and verifies `manifest.json` and `package.json` match the release version.
- Extracts the release notes for that version from `CHANGELOG.md`.
- Packages `emails-vX.Y.Z.tar.gz` and `SHA256SUMS.txt`.
- Creates and pushes the annotated `vX.Y.Z` tag and publishes the **GitHub Release** with attached archive and checksums.

If no new version is declared (or the tag already exists), the workflow skips cleanly.
