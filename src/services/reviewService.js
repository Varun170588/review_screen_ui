import api from './api.js';
import { API_ENDPOINTS } from './endpoints.js';
import { SAMPLE_DOCUMENTS } from '../constants/sampleDocuments.js';

// ---------------------------------------------------------------------------
// Review service - the ONLY place that talks to the API for review data.
// The UI/context call these functions and never see axios or endpoints.
//
// The backend (MSSQL REST APIs) is not connected yet, so USE_MOCK returns the
// sample dataset. When the API is ready:
//   1) set USE_MOCK = false
//   2) confirm the paths in endpoints.js
// ...and nothing in the UI changes. Each function already contains the real
// axios call to run in live mode.
// ---------------------------------------------------------------------------

const USE_MOCK = true;

// Simulate network latency so loaders/spinners behave like the real thing.
const mock = (data, ms = 350) =>
  new Promise((resolve) => setTimeout(() => resolve(data), ms));

/** Fetch the full review queue. */
export const getReviewList = async () => {
  if (USE_MOCK) return mock(SAMPLE_DOCUMENTS);
  const { data } = await api.get(API_ENDPOINTS.getReviewList);
  return data;
};

/** Fetch a single review document by id. */
export const getReviewById = async (id) => {
  if (USE_MOCK) return mock(SAMPLE_DOCUMENTS.find((d) => d.id === id) || null);
  const { data } = await api.get(`${API_ENDPOINTS.getReviewById}/${id}`);
  return data;
};

/** Create/save a review. */
export const saveReview = async (payload) => {
  if (USE_MOCK) return mock({ success: true, payload });
  const { data } = await api.post(API_ENDPOINTS.saveReview, payload);
  return data;
};

/** Update an existing review. */
export const updateReview = async (payload) => {
  if (USE_MOCK) return mock({ success: true, payload });
  const { data } = await api.put(API_ENDPOINTS.updateReview, payload);
  return data;
};

/** Delete a review. */
export const deleteReview = async (id) => {
  if (USE_MOCK) return mock({ success: true, id });
  const { data } = await api.delete(`${API_ENDPOINTS.deleteReview}/${id}`);
  return data;
};

/** Claim a document for review. */
export const claimReview = async (id, assignee) => {
  if (USE_MOCK) return mock({ success: true, id, assignee });
  const { data } = await api.post(API_ENDPOINTS.claimReview, { id, assignee });
  return data;
};

/** Release a claimed document. */
export const unclaimReview = async (id) => {
  if (USE_MOCK) return mock({ success: true, id });
  const { data } = await api.post(API_ENDPOINTS.unclaimReview, { id });
  return data;
};

/** Approve a reviewed document. */
export const approveReview = async (id, payload) => {
  if (USE_MOCK) return mock({ success: true, id, payload });
  const { data } = await api.post(API_ENDPOINTS.approveReview, { id, ...payload });
  return data;
};

/** Reject a document. */
export const rejectReview = async (id, reason) => {
  if (USE_MOCK) return mock({ success: true, id, reason });
  const { data } = await api.post(API_ENDPOINTS.rejectReview, { id, reason });
  return data;
};

/** Assign one or more documents to a user. */
export const assignReview = async (ids, assignee) => {
  if (USE_MOCK) return mock({ success: true, ids, assignee });
  const { data } = await api.post(API_ENDPOINTS.assignReview, { ids, assignee });
  return data;
};
