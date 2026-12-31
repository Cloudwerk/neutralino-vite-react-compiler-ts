# Security policy

## Supported versions

Fixes go into the latest version on `main`. Apps you already created from the template don't update themselves, so check the [releases](https://github.com/Cloudwerk/neutralino-vite-react-compiler-ts/releases) and carry relevant changes over.

## Reporting a vulnerability

Please don't describe security problems in a public issue.

[Report it privately on GitHub](https://github.com/Cloudwerk/neutralino-vite-react-compiler-ts/security/advisories/new). If that form is not available, open an issue that only asks for a private contact, without any details.

Helpful details are:

- what an attacker could do
- the affected file or setting
- steps to reproduce it
- your operating system and the Neutralinojs version

## Where to report what

- **This template:** its configuration, the connection code in `vite-src/src/neutralino.ts` or the documentation. Report it here.
- **Neutralinojs itself:** see the [Neutralinojs security policy](https://github.com/neutralinojs/neutralinojs/security/policy).
- **An npm package:** report it to that project. Tell us too if the template should move to a fixed version.

## Known design decision

The template allows `os.*` in `nativeAllowList`, which includes running shell commands. Reduce the list before you ship an app. The [README](../README.md#permissions) describes how.
