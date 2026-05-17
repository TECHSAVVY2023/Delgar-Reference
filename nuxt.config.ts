import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  srcDir: 'app/',
  css: ['./assets/css/main.css'],
  runtimeConfig: {
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET,
    authSecret: process.env.AUTH_SECRET || 'change-this-secret',
    authOrigin: process.env.AUTH_ORIGIN || 'http://localhost:3000',
    public: {
      apiBase: (process.env.NUXT_PUBLIC_API_BASE || 'http://127.0.0.1:8000/api').replace(/\/$/, ''),
      googleClientId: process.env.GOOGLE_CLIENT_ID || '',
      allowedEmailDomains: process.env.NUXT_PUBLIC_ALLOWED_EMAIL_DOMAINS || '',
    },
  },
  vite: {
    plugins: [
      tailwindcss() as any,
    ],
  },
  modules: ["@nuxt/fonts", "@nuxt/image", "@nuxt/icon"],
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/png', href: '/logo/delgar-logo.png' },
      ],
    },
  },
  fonts: {
    families: [
      { name: "Poppins", provider: "google" },
      { name: "Roboto Condensed", provider: "google" },
      { name: "Nunito Sans", provider: "google" },
    ],
  },
});