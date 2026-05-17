/**
 * Centralized API Endpoints for the Project
 */
export const API_ENDPOINTS = {
  // Authentication endpoints
  AUTH: {
    CHECK: "/auth/check/",
    REGISTER: "/auth/register/",
    LOGIN: "/auth/login/",
    LOGOUT: "/auth/logout/",
  },

  // User management endpoints
  USERS: {
    LIST: "/users/",
    CREATE: "/users/",
    DETAIL: (id: string | number) => `/users/${id}/`,
    EDIT: (id: string | number) => `/users/${id}/`,
    DELETE: (id: string | number) => `/users/${id}/`,
  },

  // Products and Inventory
  PRODUCTS: {
    LIST: "/products/",
    CREATE: "/products/",
    NEW_PRODUCTS: "/products/new-products/",
    UPLOAD_IMAGE: "/products/upload-image/",
    EXPORT: "/products/export/",
    DETAIL: (sku: string) => `/products/${sku}/`,
    EDIT: (sku: string) => `/products/${sku}/`,
    DELETE: (sku: string) => `/products/${sku}/`,
  },

  // Stock Management
  STOCKS: {
    EXPORT: "/stocks/export/",
  },

  // Product Categories
  CATEGORIES: {
    LIST: "/categories/",
    CREATE: "/categories/",
    UPLOAD_IMAGE: "/categories/upload-image/",
    DETAIL: (id: string | number) => `/categories/${id}/`,
    EDIT: (id: string | number) => `/categories/${id}/`,
    DELETE: (id: string | number) => `/categories/${id}/`,
  },

  // Cart and Checkout
  CART: {
    ITEMS: "/cart-items/",
    ITEM_DETAIL: (id: string | number) => `/cart-items/${id}/`,
    CREATE_SESSION: "/checkout/create-session/",
    COMPLETE_SESSION: "/checkout/complete-session/",
  },

  // Order Management
  ORDERS: {
    LIST: "/orders/",
    COMPLETE: (id: string | number) => `/orders/${id}/complete/`,
  },

  // Dashboard and Sales
  SALES: {
    OVERVIEW: "/sales/overview/",
    EXPORT: "/sales/export/",
  },

  // Notifications
  NOTIFICATIONS: {
    LIST: "/notifications/",
    UNREAD_COUNT: "/notifications/unread_count/",
    MARK_ALL_READ: "/notifications/mark_all_as_read/",
    MARK_READ: (id: string | number) => `/notifications/${id}/mark_as_read/`,
    DETAIL: (id: string | number) => `/notifications/${id}/`,
  },

  // System Logs
  LOGS: {
    LIST: "/logs/",
  }
};

