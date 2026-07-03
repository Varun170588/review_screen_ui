import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import ComplianceReview from '../../components/review/ComplianceReview.jsx';
import { useDocuments } from '../../hooks/useDocuments.js';
import { NoData } from '../../components/common/NoData.jsx';

// Review screen (route "/review/:id"). Uses the row passed via router state (the
// claimed grid row) when present; otherwise falls back to a context lookup by id.
// Renders the verbatim ComplianceReview component. Approve -> history, reject/back -> queue.
export const ReviewScreenPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { getDocumentById, approve, reject } = useDocuments();

  const doc = location.state?.doc || (id ? getDocumentById(id) : null);
  if (!doc) return <NoData message="Document not found in the review queue." />;

  const handleApprove = (d) => {
    approve(d);
    navigate(`/history/${d.id}`);
  };

  const handleReject = (docId) => {
    reject(docId);
    navigate('/');
  };

  return (
    <ComplianceReview
      doc={doc}
      onApprove={handleApprove}
      onReject={handleReject}
      onBack={() => navigate('/')}
    />
  );
};
