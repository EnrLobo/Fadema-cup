// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  // Ativa o módulo do Tailwind CSS no Nuxt
  modules: ['@nuxtjs/tailwindcss'],

  // Configuração das variáveis de ambiente e chaves secretas
  runtimeConfig: {
    // Chaves privadas: ficam escondidas e funcionam apenas no lado do servidor (/server/api)
    rapidApiKey: process.env.RAPID_API_KEY,

    // Chaves públicas: ficam visíveis e disponíveis no front-end (componentes e páginas)
    public: {
      firebaseApiKey: process.env.FIREBASE_API_KEY,
      firebaseAuthDomain: process.env.FIREBASE_AUTH_DOMAIN,
      firebaseProjectId: process.env.FIREBASE_PROJECT_ID,
      firebaseStorageBucket: process.env.FIREBASE_STORAGE_BUCKET,
      firebaseMessagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
      firebaseAppId: process.env.FIREBASE_APP_ID,
    }
  }
})