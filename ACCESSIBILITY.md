# Accessibility

`mariozaizar/emails` is committed to providing an accessible, inclusive experience for all users and contributors, following [GitHub's accessibility best practices](https://accessibility.github.com/) and [WCAG 2.1](https://www.w3.org/TR/WCAG21/) principles wherever applicable to a shared `.eml` test fixture corpus.

---

## Documentation & Asset Accessibility

- Repository documentation is written in clean, semantic Markdown with logical heading hierarchies (`#`, `##`, `###`) for screen readers and keyboard navigation.
- Banner images and visual assets include descriptive `alt` text and maintain strong foreground/background contrast.
- Machine-readable fixture metadata is provided in `manifest.json` with plain-language descriptions, tags, categories, and RFC references so fixtures can be discovered without relying solely on filenames.

---

## Fixture Hygiene & Readability

- All fixtures are plain text or standard RFC 2045/5322 MIME payloads with preserved line endings (`*.eml -text` in `.gitattributes`), ensuring consistent rendering across assistive tools, terminal viewers, and editors.
- Synthetic fixtures use clear, sanitized placeholder data (`example.com`, RFC 5737 IPs) without distracting real-world tracking bloat or offensive content.

---

## Feedback & Reporting Accessibility Issues

If you encounter an accessibility barrier—such as unclear documentation structure, missing alt text, or hard-to-navigate metadata—please let us know:

- Open an issue using our [Bug report](https://github.com/mariozaizar/emails/issues/new?template=bug_report.yml) or [New fixture request](https://github.com/mariozaizar/emails/issues/new?template=new_fixture.yml) form.
- Include details about the affected file or page and any assistive technology you use so we can address the issue accurately.
