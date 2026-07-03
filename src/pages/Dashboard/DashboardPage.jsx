import React from 'react';
import { useNavigate } from 'react-router-dom';
import ReviewQueue from '../../components/review/ReviewQueue.jsx';
import { useDownloadCoi } from '../../hooks/useDownloadCoi.js';
import { Loader } from '../../components/common/Loader.jsx';
import { ErrorMessage } from '../../components/common/ErrorMessage.jsx';

// Review screen (route "/"). On load it calls the DownloadCOI API (via the hook)
// and binds the returned mail-message rows to the existing ReviewQueue grid.
// Claiming a row opens the compliance-review window, carrying the row along.
export const DashboardPage = () => {
  const navigate = useNavigate();
  const { rows, loading, error, reload } = useDownloadCoi({
    searchId: 1,
    searchName: 'EMAIL_DOWNLOAD',
    clientEmailGroupId: 'V',
  });

  if (loading) return <Loader label="Loading COI mail messages..." />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  const handleClaim = (row, id) => {
    // Navigate to the review window; pass the clicked row via router state so the
    // review screen can render it without another lookup.
    navigate(`/review/${id}`, { state: { doc: row } });
  };

  return <ReviewQueue documents={rows} onClaim={handleClaim} />;
};
