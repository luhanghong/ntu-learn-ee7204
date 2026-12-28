# Security Policy

## Supported Versions

This repository has no versioned releases. Fixes land on `main` only.

| Version | Supported |
|---|---|
| `main` (latest commit) | Yes |
| Older commits | No |

## Reporting a Vulnerability

Please do not report security problems in public issues, discussions, or pull requests.

Report them privately: [Report a vulnerability](https://github.com/luhanghong/ntu-learn-ee7204/security/advisories/new) (the **Security** tab, then **Report a vulnerability**).

Include what you can of:

- the affected file and the commit you tested;
- steps to reproduce;
- the impact, and a suggested fix if you have one.

## What to Expect

- An acknowledgement within 7 days. This is a single-maintainer repository, so responses are best effort.
- Updates as the report is triaged and fixed, through the private report.
- Coordinated handling: the fix lands on `main`, with credit to you unless you prefer otherwise.

## Scope

In scope: the extractor script in `scripts/`, the study-guide pages and their scripts, and any secret or personal data committed by mistake.

Out of scope: vulnerabilities in third-party software (poppler, pypdf, conda, the vendored KaTeX and three.js, agent tools); report those upstream.
