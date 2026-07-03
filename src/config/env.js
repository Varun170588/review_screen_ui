// ---------------------------------------------------------------------------
// Central place that reads environment variables. NOTHING else in the app should
// touch import.meta.env directly - import from here instead. This keeps env
// access in one file, so changing/defaulting a variable is a one-line edit.
// ---------------------------------------------------------------------------

export const ENV = {
  // Base URL of the backend REST API. Configured in .env (VITE_API_BASE_URL).
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://uat.ebixcerts.com/odSProapi/api',

  // Axios timeout (ms). Configured in .env (VITE_API_TIMEOUT).
  API_TIMEOUT: Number(import.meta.env.VITE_API_TIMEOUT) || 30000,

  // Service-account credentials used by the auth service (.env VITE_AUTH_*).
  AUTH_USERNAME: import.meta.env.VITE_AUTH_USERNAME || '',
  AUTH_PASSWORD: import.meta.env.VITE_AUTH_PASSWORD || '',

  // Current mode ("development" / "production"), provided by Vite.
  MODE: import.meta.env.MODE,
};
