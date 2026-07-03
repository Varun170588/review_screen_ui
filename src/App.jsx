import React from 'react';
import { DocumentsProvider } from './context/DocumentsContext.jsx';
import { AppRoutes } from './routes/AppRoutes.jsx';

// Root component: wraps the routed app in the DocumentsProvider so the review
// document state (list, selection, claim/approve/etc.) is shared across every
// route without prop-drilling. Routing itself lives in AppRoutes.
export default function App() {
  return (
    <DocumentsProvider>
      <AppRoutes />
    </DocumentsProvider>
  );
}
