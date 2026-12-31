<div align="center">

# Neutralinojs + Vite + React Compiler + TypeScript

A template for building lightweight desktop apps with [Neutralinojs](https://neutralino.js.org/), [React](https://react.dev/) and [Vite](https://vite.dev/), with the React Compiler switched on.

[![CI](https://github.com/Cloudwerk/neutralino-vite-react-compiler-ts/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Cloudwerk/neutralino-vite-react-compiler-ts/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/github/license/Cloudwerk/neutralino-vite-react-compiler-ts)](LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](https://github.com/Cloudwerk/neutralino-vite-react-compiler-ts/blob/main/.github/CONTRIBUTING.md)

![Neutralinojs client version](https://img.shields.io/github/package-json/dependency-version/Cloudwerk/neutralino-vite-react-compiler-ts/@neutralinojs/lib?filename=vite-src%2Fpackage.json&label=Neutralinojs)
![React version](https://img.shields.io/github/package-json/dependency-version/Cloudwerk/neutralino-vite-react-compiler-ts/react?filename=vite-src%2Fpackage.json&label=React&logo=react)
![Vite version](https://img.shields.io/github/package-json/dependency-version/Cloudwerk/neutralino-vite-react-compiler-ts/dev/vite?filename=vite-src%2Fpackage.json&label=Vite&logo=vite)
![TypeScript version](https://img.shields.io/github/package-json/dependency-version/Cloudwerk/neutralino-vite-react-compiler-ts/dev/typescript?filename=vite-src%2Fpackage.json&label=TypeScript&logo=typescript)

[Quick start](#quick-start) · [Native API](#using-the-native-api) · [Configuration](#configuration) · [Troubleshooting](#troubleshooting) · [Contributing](#contributing)

<img src="https://raw.githubusercontent.com/Cloudwerk/neutralino-vite-react-compiler-ts/main/.github/assets/screenshot.png" alt="The template's start page in a Neutralinojs window, with a counter button and links to the documentation" width="640">

</div>

## Why this template

Neutralinojs renders your app in the webview that the operating system already provides, so you don't ship a browser with every app. This template connects it to a current React toolchain:

- **React Compiler** memoizes components at build time, so you rarely need `useMemo` or `useCallback` by hand.
- **Native API connected.** Import from `@neutralinojs/lib` in any component and call the operating system.
- **Hot reload in the app window.** `neu run` starts Vite and the desktop window together.
- **Type checking and linting** with TypeScript and [Oxlint](https://oxc.rs/docs/guide/usage/linter), including the rules of hooks.
- **Small on purpose.** No router, state library or CSS framework to remove first.

Prefer SWC and ESLint, without the React Compiler? Use the sister template [neutralinojs-vite-react-ts](https://github.com/Cloudwerk/neutralinojs-vite-react-ts).

## Quick start

### Prerequisites

- [Node.js](https://nodejs.org/) 22.12 or newer
- The [Neutralinojs CLI](https://neutralino.js.org/docs/cli/neu-cli): `npm install -g @neutralinojs/neu`
- On Linux, WebKitGTK. On Ubuntu 24.04, that is `libwebkit2gtk-4.1-0`.

### Create an app

```bash
neu create myapp --template Cloudwerk/neutralino-vite-react-compiler-ts
cd myapp
neu run
```

The CLI downloads the template and the Neutralinojs binaries, sets the app name and installs the npm packages.

<details>
<summary>Set it up by hand instead</summary>

1. Clone this repository, or click **Use this template** on GitHub and clone your copy.
2. In `neutralino.config.json`, set `modes.window.title` and `cli.binaryName` to your app name.
3. In the repository root, run `neu update` to download the Neutralinojs binaries.
4. Install the npm packages: `npm install --prefix vite-src`
5. Start the app from the repository root: `neu run`

</details>

## Development

Run the `neu` commands in the repository root and the `npm` scripts in `vite-src`.

| Command | What it does |
|---|---|
| `neu run` | Starts the Vite dev server and opens the app window with hot reload |
| `neu build` | Builds the frontend and packages the app into `dist/` |
| `neu build --release` | Does the same and adds a ZIP file for distribution |
| `npm run dev` | Starts only the frontend in the browser, without the native API |
| `npm run build` | Type-checks and builds only the frontend |
| `npm run lint` | Runs Oxlint |

While the app is running, `neu run` temporarily changes the `__neutralino_globals.js` script in `vite-src/index.html`. Close the app window to stop it. If you interrupt the command instead, the change can stay behind, so revert it before you commit or build.

### Project structure

```text
.
├── neutralino.config.json    Window, permissions and build settings
└── vite-src/                 The React app
    ├── index.html
    ├── vite.config.ts        Vite, React and React Compiler setup
    ├── .oxlintrc.json        Lint rules
    ├── public/               Files copied to the build unchanged
    └── src/
        ├── main.tsx          Entry point
        ├── neutralino.ts     Connects to the native API
        └── App.tsx           Start page, replace it with your own
```

## Using the native API

`vite-src/src/neutralino.ts` opens the connection before any component loads, so you can call the API directly:

```tsx
import { useEffect, useState } from 'react'
import { os } from '@neutralinojs/lib'

function DocumentsPath() {
  const [path, setPath] = useState('')

  useEffect(() => {
    os.getPath('documents').then(setPath, console.error)
  }, [])

  return <p>{path}</p>
}
```

The [Neutralinojs API reference](https://neutralino.js.org/docs/api/overview) lists all methods.

### Permissions

In window mode, only the methods listed in `nativeAllowList` inside the `neutralino.config.json` file can be called. The `browser` and `chrome` modes define a `nativeBlockList` instead, which allows every method it does not list.

> [!IMPORTANT]
> The template allows `os.*`, which includes running shell commands. Before you ship an app, reduce the list to the methods you use, for example `os.getPath`.

## Configuration

These are the settings in `neutralino.config.json` you will most likely change first:

| Setting | Purpose |
|---|---|
| `applicationId` | Unique ID such as `com.example.myapp`. Not set in the template, so add your own. |
| `version` | Version of your app |
| `modes.window.title` | Window title |
| `modes.window.width`, `height` | Initial window size |
| `modes.window.enableInspector` | Opens the developer tools. Set it to `false` for releases. |
| `nativeAllowList` | Native methods the app may call |
| `cli.binaryName` | Name of the generated executables |

See the [configuration reference](https://neutralino.js.org/docs/configuration/neutralino.config.json) for everything else.

## Building and distributing

```bash
neu build --release
```

The result is in `dist/`. One build covers every platform whose Neutralinojs binary is in `bin/`, so you don't need a separate build machine for each. For installers and code signing, see the [Neutralinojs distribution guide](https://neutralino.js.org/docs/distribution/overview).

## Troubleshooting

<details>
<summary>Native calls don't work and the console says "Not connected to Neutralinojs"</summary>

Only one window can use the connection. If you open the same address in a second browser or tab, the page renders there, but native calls don't work.

If it happens in the app window itself, check whether the path of the app folder or a value in `globalVariables` contains an apostrophe. Neutralinojs does not escape it in `__neutralino_globals.js`, which breaks the script.

</details>

<details>
<summary>A native call is rejected with <code>NE_RT_NATPRME</code></summary>

The method is not permitted. Add it to `nativeAllowList` in `neutralino.config.json` and restart the app.

</details>

<details>
<summary>Can I upgrade to Babel 8?</summary>

Not yet. React Compiler 1.0.0 silently skips components that destructure props with default values, such as `({ size = 1 })`, when it runs on Babel 8. Build and lint still pass, so the problem is easy to miss. Keep `@babel/core` on version 7 until the compiler supports it.

</details>

## Platform status

Neutralinojs supports Windows, macOS and Linux. This template has been tested in the app window on Linux with Neutralinojs 6.11.0 and CLI 11.8.0. Reports from Windows and macOS are very welcome, [open an issue](https://github.com/Cloudwerk/neutralino-vite-react-compiler-ts/issues/new/choose) to share yours.

## Contributing

Bug reports, ideas and pull requests are welcome. The [contributing guide](https://github.com/Cloudwerk/neutralino-vite-react-compiler-ts/blob/main/.github/CONTRIBUTING.md) explains the setup and what to check before you open a pull request. Please report security problems privately, as described in the [security policy](https://github.com/Cloudwerk/neutralino-vite-react-compiler-ts/blob/main/.github/SECURITY.md).

If the template saves you some time, a star helps others find it.

## Built with

[Neutralinojs](https://github.com/neutralinojs/neutralinojs) · [React](https://github.com/facebook/react) · [Vite](https://github.com/vitejs/vite) · [Oxc](https://github.com/oxc-project/oxc). The frontend is based on Vite's `react-compiler-ts` template.

## License

[MIT](LICENSE) © CloudWerk GmbH
