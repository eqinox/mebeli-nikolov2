export const APP_CONFIG = {
  name: 'Мебели Николов',
  description: '3D конфигуратор за кухни',
  defaultLocale: 'bg',
} as const;

export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001',
  endpoints: {
    auth: {
      register: '/auth/register',
      login: '/auth/login',
      me: '/auth/me',
      google: '/auth/google',
      facebook: '/auth/facebook',
    },
    designs: {
      base: '/designs',
      my: '/designs/my',
      share: (token: string) => `/designs/share/${token}`,
    },
    quotes: {
      base: '/quotes',
    },
  },
} as const;

export const ROUTES = {
  home: '/',
  login: '/vhod',
  register: '/registratsiya',
  myKitchens: '/moi-kuhni',
  admin: '/admin',
  designer: '/konfigurator',
  designerShare: (token: string) => `/konfigurator/${token}`,
} as const;

export const SESSION_KEYS = {
  guestSessionId: 'mebeli_guest_session_id',
  authToken: 'mebeli_auth_token',
} as const;

export const AUTH_PROVIDERS = {
  email: 'email',
  google: 'google',
  facebook: 'facebook',
} as const;
