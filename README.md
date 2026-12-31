# Neutralinojs + Vite + React Compiler + Typescript
A simple [React](https://react.dev/) template for building [Neutralinojs](https://neutralino.js.org/) apps with [Vite](https://vitejs.dev/) as bundler and [Typescript](https://www.typescriptlang.org/)

This package uses **React Compiler** and OxLint. For a version using **React SWC**, check out our other template [Neutralino Vite React TS](https://github.com/Cloudwerk/neutralinojs-vite-react-ts)

## How to set up
### Prerequisites
All prerequisites of Neutralino, Vite, React and Typescript apply. You should have Neutralinojs CLI installed.
### Setup with Neutralino CLI
Create a new Neutralinojs project with this template with the following command:
1. `neu create myapp --template Cloudwerk/neutralino-vite-react-compiler-ts`
2. `cd myapp`
### Manual Setup (with Neutralino CLI)
1. Clone this repository
2. Adjust the `modes.window.title` and `cli.binaryName` to your desired Application Name inside the `neutralino.config.json` file
3. Open a Terminal inside the repos root
4. run `neu update`
5. run `cd vite-src`
6. Adjust the `name` property to your desired Application Name inside the `package.json` file
7. run `npm install`
8. run `cd ..` to get back to the repos root

## Known Issues
- The native API does not work if the path of the app folder or a value in `globalVariables` contains an apostrophe. Neutralinojs does not escape it in `__neutralino_globals.js`.

## How to develop

Start the React development server and Neutralinojs app:

```bash
neu run
```

While the app is running, `neu run` temporarily changes the `__neutralino_globals.js` script in `vite-src/index.html`. Close the app window to stop it. If you interrupt the command instead, the change can stay behind, so revert it before you commit or build.

The Neutralinojs client is initialized in `vite-src/src/neutralino.ts`, so you can use the native API in your components:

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

In window mode, only the methods listed in `nativeAllowList` inside the `neutralino.config.json` file can be called. The `browser` and `chrome` modes define a `nativeBlockList` instead, which allows every method it does not list.

## How to bundle the app

Trigger a new React build and create the application bundle with the following command:
```bash
neu build
```

## License

[MIT](LICENSE)
