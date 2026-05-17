import type { NavigationGuard } from 'vue-router';

declare module 'nuxt/schema' {
  interface PageMeta {
    middleware?: string | string[] | NavigationGuard | NavigationGuard[];
  }
}

declare module 'vue-router' {
  interface RouteMeta {
    middleware?: string | string[] | NavigationGuard | NavigationGuard[];
  }
}
