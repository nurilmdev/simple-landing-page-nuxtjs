// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  routeRules: {
    '/': { prerender: true },
  },
  tailwindcss: {
    // Memastikan Nuxt membaca file tailwind.config.js kita
    configPath: '/tailwind.config.js',
  },
});
