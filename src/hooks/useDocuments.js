import { useContext } from 'react';
import { DocumentsContext } from '../context/DocumentsContext.jsx';

// Convenience hook for consuming DocumentsContext. Throws a clear error if used
// outside the provider - saves debugging time for future developers.
export const useDocuments = () => {
  const ctx = useContext(DocumentsContext);
  if (!ctx) {
    throw new Error('useDocuments must be used within a <DocumentsProvider>.');
  }
  return ctx;
};
