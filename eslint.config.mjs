import withNuxt from './nuxt-build/eslint.config.mjs'

export default await withNuxt({
  ignores: ['nuxt-build/**', '.nuxt-build/**', '.output/**']
}).toConfigs()
