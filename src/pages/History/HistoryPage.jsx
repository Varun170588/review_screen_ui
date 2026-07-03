import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import HistoryScreen from '../../components/review/HistoryScreen.jsx';
import { useDocuments } from '../../hooks/useDocuments.js';

// History screen (routes "/history" and "/history/:id"). The verbatim
// HistoryScreen already handles a null doc (as in the original wireframe).
export const HistoryPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getDocumentById } = useDocuments();

  const doc = id ? getDocumentById(id) : null;

  return <HistoryScreen doc={doc} onBack={() => navigate('/')} />;
};
