import api from './api.js';
import { API_ENDPOINTS } from './endpoints.js';

// ---------------------------------------------------------------------------
// downloadCoiService - the DownloadCOI API (listing_tblMailMessage).
// Auth/token handling is done centrally by the api client interceptors; this
// service never attaches headers or touches tokens.
// ---------------------------------------------------------------------------

/**
 * Fetches COI mail-message rows.
 * @param {{ searchId?: number, searchName?: string, clientEmailGroupId?: string }} params
 * @returns {Promise<Array<Object>>} the rows returned by the stored procedure
 */
export const downloadCoi = async (params = {}) => {
  const body = {
    searchId: params.searchId ?? 0,
    searchName: params.searchName ?? null,
    clientEmailGroupId: params.clientEmailGroupId ?? null,
  };

  const { data } = await api.post(API_ENDPOINTS.downloadCoi, body);
  // API envelope: { data: [...rows], success, message }
  return Array.isArray(data?.data) ? data.data : [];
};
