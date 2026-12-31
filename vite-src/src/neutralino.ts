import { init } from '@neutralinojs/lib'

// Neutralinojs hands out its token only once. A second browser tab gets the port but no token,
// and init() would replace the page with an error message there.
const hasToken = Boolean(window.NL_TOKEN || sessionStorage.getItem('NL_TOKEN'))

if (window.NL_PORT && hasToken) {
  init()
} else if (import.meta.env.PROD) {
  console.error(
    'Not connected to Neutralinojs, native API calls will not work. ' +
      'Either /__neutralino_globals.js failed to load or another window already uses the connection.',
  )
}
