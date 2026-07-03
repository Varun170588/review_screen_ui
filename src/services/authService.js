import axios from 'axios';
import { ENV } from '../config/env.js';
import { API_ENDPOINTS } from './endpoints.js';

// ---------------------------------------------------------------------------
// authService - the ONLY place that performs login and owns the access token.
// No component or other service implements authentication logic.
//
// Design notes:
// - login() uses a BARE axios instance (no interceptors) so the auth endpoint is
//   never itself intercepted/retried -> avoids infinite recursion on 401.
// - Single-flight: concurrent callers share one in-flight login request, so a
//   burst of parallel requests triggers exactly one login.
// ---------------------------------------------------------------------------

const TOKEN_KEY = 'authToken';

// Bare client used ONLY for the login call.
const authClient = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: ENV.API_TIMEOUT,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
});

let inflightLogin = null;

/** Returns the stored access token (or null). */
export const getToken = () => localStorage.getItem(TOKEN_KEY);

/** Persists the access token. */
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);

/** Removes the stored access token. */
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

/**
 * Logs in with the configured service credentials and stores the token.
 * Reuses an in-flight login if one is already running (single-flight).
 */
export const login = async () => {
  if (inflightLogin) return inflightLogin;

  inflightLogin = (async () => {
    try {
      const { data } = await authClient.post(API_ENDPOINTS.login, {
        username: ENV.AUTH_USERNAME,
        password: ENV.AUTH_PASSWORD,
      });
      // API envelope: { data: { token, tokenType, expiresIn }, success, message }
      const token = data?.data?.token;
      if (!token) {
        throw new Error('Login response did not contain a token.');
      }
      setToken(token);
      console.info('[authService] Authenticated; token stored.');
      return token;
    } finally {
      inflightLogin = null;
    }
  })();

  return inflightLogin;
};

/**
 * Returns an existing token, or logs in exactly once if none exists.
 * Used by the request interceptor so we "login only when the token is missing".
 */
export const ensureToken = async () => getToken() || login();
