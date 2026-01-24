import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import ResizeObserver from 'resize-observer-polyfill'

// 1. Fix the Observer errors globally
global.ResizeObserver = ResizeObserver

// 2. Export a shared Vuetify instance for all tests
export const vuetify = createVuetify({
  components,
  directives,
})
