# Changelog

Versions here refer to the standalone public Diagnostics Redactor source, independently of the Anchoris Mac app support workflow.

## 0.1.0 — 2026-12-24

First tagged public source release of the existing local log-redaction tool.

- Mask common credential fields and recognized user-directory prefixes in text and JSON logs.
- Read a selected local file or standard input and print a reviewable copy; the original is left unchanged and no network request is made by the tool.
- Provide synthetic input/output examples, automated tests and documentation for important exclusions and limitations.
- Document source-available licensing, contribution rules, security reporting and trademark guidance.

Redaction is best effort: names, filenames, unrecognized secrets and other identifying details may remain. Review the output before sharing it. Existing PolyForm Noncommercial 1.0.0 terms remain in effect.
