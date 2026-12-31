# Contributing

Thanks for helping to improve this template. Small fixes are as welcome as larger ideas.

## Before you start

- **Bugs and ideas:** search the [existing issues](https://github.com/Cloudwerk/neutralino-vite-react-compiler-ts/issues) first, then open a new one with the matching form.
- **Larger changes:** open an issue before you write code, so we can agree on the direction.
- **Security problems:** don't open a public issue. Follow the [security policy](SECURITY.md).

## What fits this template

People start new apps from this repository, so everything in it ends up in their projects. We keep it small:

- New dependencies need a clear benefit for almost every app.
- Routers, state libraries, UI kits and CSS frameworks are up to the app and don't belong here.
- `@babel/core` stays on version 7 until the React Compiler supports Babel 8. The [README](../README.md#troubleshooting) explains why.

## Setup

You need Node.js 22.12 or newer and the Neutralinojs CLI.

```bash
git clone https://github.com/Cloudwerk/neutralino-vite-react-compiler-ts.git
cd neutralino-vite-react-compiler-ts
neu update
npm install --prefix vite-src
neu run
```

`neu update` writes the downloaded version into `neutralino.config.json` and reformats the file. Leave that change out of your commit.

## Pull requests

1. Fork the repository and create a branch from `main`.
2. Keep each pull request to one topic.
3. Write commit subjects in the imperative, for example "Fix blank window on startup".
4. Run the checks below and describe what you tested, including your operating system.

There is no automated test suite yet. CI runs lint and build on Linux, Windows and macOS. Please check the rest by hand:

- [ ] `npm run lint` and `npm run build` pass in `vite-src`
- [ ] `neu run` opens the app and hot reload works
- [ ] The app from `neu build` starts
- [ ] The README still matches the behavior
- [ ] `vite-src/index.html` contains no `localhost` address left behind by `neu run`

## Files that stay in this repository

`.gitattributes` keeps `.github/` out of the archives that GitHub generates. `neu create` downloads such an archive, so new apps don't inherit our contribution files and workflows. Put anything that only concerns this repository in `.github/`.

By contributing, you agree that your contribution is licensed under the [MIT License](../LICENSE).
