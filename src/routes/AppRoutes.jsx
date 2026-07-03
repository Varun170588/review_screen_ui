import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout.jsx';
import { DashboardPage } from '../pages/Dashboard/DashboardPage.jsx';
import { ReviewScreenPage } from '../pages/ReviewScreen/ReviewScreenPage.jsx';
import { HistoryPage } from '../pages/History/HistoryPage.jsx';
import { NotFoundPage } from '../pages/NotFound/NotFoundPage.jsx';

// ---------------------------------------------------------------------------
// Centralized route table. All routes render inside <AppLayout> (top bar +
// sidebar shell). To add a page: create it under src/pages, then add one <Route>.
//
//   /                -> Dashboard (review queue)
//   /review/:id      -> Compliance review for a document
//   /history[/:id]   -> Approval/history screen
//   *                -> 404
// ---------------------------------------------------------------------------
export const AppRoutes = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/review" element={<ReviewScreenPage />} />
      <Route path="/review/:id" element={<ReviewScreenPage />} />
      <Route path="/history" element={<HistoryPage />} />
      <Route path="/history/:id" element={<HistoryPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);
