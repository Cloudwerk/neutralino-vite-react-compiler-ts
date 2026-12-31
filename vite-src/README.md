# Frontend

The React app that Neutralinojs shows in its window. See the [main README](../README.md) for setup, the native API and distribution.

## React Compiler

The compiler runs through Babel and is set up in `vite.config.ts`. It makes the dev server and the build a little slower. To leave a single component out, add the `'use no memo'` directive to it. The [React documentation](https://react.dev/learn/react-compiler) covers the details.

`@vitejs/plugin-react` also has a [native version of the compiler](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) that works without Babel. It is still experimental, so the template doesn't use it.

## Type-aware linting

Oxlint can use type information for additional rules, for example to find promises that nobody awaits. Install the add-on:

```bash
npm install -D oxlint-tsgolint
```

Then add this option to the existing `.oxlintrc.json`:

```json
{
  "options": {
    "typeAware": true
  }
}
```

The [Oxlint rules reference](https://oxc.rs/docs/guide/usage/linter/rules) lists all rules.
