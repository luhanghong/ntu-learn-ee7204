# Security Policy

## Supported Versions

This repository has no versioned releases. Fixes land on `main` only.

| Version | Supported |
|---|---|
| `main` (latest commit) | Yes |
| Older commits | No |

## Reporting a Vulnerability

Please do not put details of a security problem in issues, discussions, or pull requests.

To report one, [open an issue](https://github.com/rohanhong/docs.ntu-learn-ee7204/issues/new) titled "Security contact request" that contains no details of the problem; the maintainer will reply there to agree on a private channel.

Include what you can of:

- the affected file and the commit you tested;
- steps to reproduce;
- the impact, and a suggested fix if you have one.

## What to Expect

- An acknowledgement within 7 days. This is a single-maintainer repository, so responses are best effort.
- Updates as the report is triaged and fixed.
- Coordinated handling: the fix lands on `main`, with credit to you unless you prefer otherwise.

## Scope

In scope: the extractor script in `scripts/`, the study-guide pages and their scripts, the agent skills in `.agents/skills/`, and any secret or personal data committed by mistake.

Out of scope: vulnerabilities in third-party software (poppler, pypdf, conda, the vendored KaTeX, agent tools); report those upstream.
