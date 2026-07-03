import React, { createContext, useCallback, useEffect, useState } from 'react';
import {
  getReviewList,
  claimReview,
  unclaimReview,
  approveReview,
  rejectReview,
  assignReview,
} from '../services/reviewService.js';

// ---------------------------------------------------------------------------
// DocumentsContext holds the review-queue state and the workflow operations
// (claim / unclaim / approve / reject / assign) so they are shared across all
// routes. State transitions mirror the original wireframe exactly; the only
// change is that data now flows through the service layer (reviewService),
// making the switch to the real MSSQL API a service-only change.
//
// NOTE: these handlers update local state AND call the service. Navigation is
// intentionally NOT here - pages decide where to go after an action.
// ---------------------------------------------------------------------------

export const DocumentsContext = createContext(null);

export const DocumentsProvider = ({ children }) => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load the queue on mount (from the service; mock or live API).
  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await getReviewList();
      setDocuments(Array.isArray(list) ? list : []);
    } catch (err) {
      setError('Unable to load the review queue. Please try again.');
      setDocuments([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const getDocumentById = useCallback(
    (id) => documents.find((d) => d.id === id) || null,
    [documents]
  );

  const claim = useCallback((doc) => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === doc.id ? { ...d, assigned: 'Claimed', status: 'In Review', action: 'Unclaim' } : d
      )
    );
    claimReview(doc.id, doc.assignee).catch(() => {});
    return { ...doc, assigned: 'Claimed', status: 'In Review', action: 'Unclaim' };
  }, []);

  const unclaim = useCallback((docId) => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === docId
          ? { ...d, assigned: 'Unassigned', status: 'Pending Review', action: 'Claim', assignee: '' }
          : d
      )
    );
    unclaimReview(docId).catch(() => {});
  }, []);

  const approve = useCallback((doc) => {
    setDocuments((prev) => prev.map((d) => (d.id === doc.id ? { ...d, status: 'Approved' } : d)));
    approveReview(doc.id).catch(() => {});
    return { ...doc, status: 'Approved' };
  }, []);

  const reject = useCallback((docId) => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === docId ? { ...d, status: 'Rejected', assigned: 'Unassigned', action: 'Claim' } : d
      )
    );
    rejectReview(docId).catch(() => {});
  }, []);

  const assign = useCallback((docIds, assignee) => {
    setDocuments((prev) =>
      prev.map((d) =>
        docIds.includes(d.id) ? { ...d, assignee, assigned: assignee || 'Unassigned' } : d
      )
    );
    assignReview(docIds, assignee).catch(() => {});
  }, []);

  const value = {
    documents,
    loading,
    error,
    reload: loadData,
    getDocumentById,
    claim,
    unclaim,
    approve,
    reject,
    assign,
  };

  return <DocumentsContext.Provider value={value}>{children}</DocumentsContext.Provider>;
};
