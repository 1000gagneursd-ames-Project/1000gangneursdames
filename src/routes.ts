export const ROUTES = {
  home: '/',
  login: '/connexion',
  register: '/inscription',
  forgotPassword: '/mot-de-passe-oublie',
  /** Opened from the e-mail link: /nouveau-mot-de-passe?token=… */
  resetPassword: '/nouveau-mot-de-passe',
} as const
