import axios from 'axios';
import { ENV } from '../config/env.js';
import { ensureToken, login, clearToken } from './authService.js';

// ---------------------------------------------------------------------------
// Central Axios client for the whole app. Every service imports THIS instance,
// so base URL, timeout, token injection, retry, and error handling live in one
// place. Components/services never attach auth headers themselves.
// ---------------------------------------------------------------------------

const api = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: ENV.API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ---- Request interceptor ----------------------------------------------------
// Ensures a token exists (logs in ONLY if missing) and injects it as a Bearer
// header on every outgoing request.
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await ensureToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (err) {
      console.error('[api] Could not obtain an auth token before the request.', err);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ---- Response interceptor ---------------------------------------------------
// Centralized handling:
//   401 -> token missing/expired: re-login ONCE, then retry the original request.
//   500 -> log server error. Network/timeout -> log. Everything else rejects.
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;

    if (error.response) {
      const { status } = error.response;

      // Auto re-authenticate + retry, guarded by _retry to prevent loops.
      if (status === 401 && original && !original._retry) {
        original._retry = true;
        try {
          clearToken();
          const token = await login();
          original.headers = original.headers || {};
          original.headers.Authorization = `Bearer ${token}`;
          console.info('[api] 401 -> re-authenticated; retrying original request.');
          return api(original);
        } catch (loginError) {
          console.error('[api] Re-authentication after 401 failed.', loginError);
          return Promise.reject(loginError);
        }
      }

      if (status === 500) {
        console.error('[api] 500 Server error.', error.response.data);
      }
    } else if (error.code === 'ECONNABORTED') {
      console.error('[api] Request timed out.');
    } else {
      console.error('[api] Network error - no response received.');
    }

    return Promise.reject(error);
  }
);

export default api;
