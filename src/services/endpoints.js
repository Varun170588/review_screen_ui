// ---------------------------------------------------------------------------
// Single source of truth for API endpoint paths (relative to VITE_API_BASE_URL).
// To repoint the frontend, change the base URL in .env and, if needed, the paths
// here. No UI or component code needs to change.
// ---------------------------------------------------------------------------

export const API_ENDPOINTS = {
  // Authentication
  login: '/auth/login',

  // COI mail messages (listing_tblMailMessage)
  downloadCoi: '/downloadcoi',

  // Review workflow (existing)
  getReviewList: '/review/list',
  getReviewById: '/review',        // usage: `${getReviewById}/${id}`
  saveReview: '/review/save',
  updateReview: '/review/update',
  deleteReview: '/review/delete',
  claimReview: '/review/claim',
  unclaimReview: '/review/unclaim',
  approveReview: '/review/approve',
  rejectReview: '/review/reject',
  assignReview: '/review/assign',
};
