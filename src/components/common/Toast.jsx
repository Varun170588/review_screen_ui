import React from 'react';

// ---------------------------------------------------------------------------
// Toast placeholder. Kept intentionally minimal so a real toast library or a
// context-based notifier can be dropped in later without changing call sites.
// Render <Toast message="Saved" type="success" /> conditionally, or wire it to
// a future NotificationContext.
// ---------------------------------------------------------------------------
export const Toast = ({ message, type = 'info' }) => {
  if (!message) return null;
  const palette = {
    info: { bg: '#eff6ff', border: '#bfdbfe', color: '#1d4ed8' },
    success: { bg: '#f0fdf4', border: '#bbf7d0', color: '#16a34a' },
    error: { bg: '#fef2f2', border: '#fecaca', color: '#b91c1c' },
  };
  const c = palette[type] || palette.info;
  const style = {
    position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000,
    background: c.bg, border: `1px solid ${c.border}`, color: c.color,
    padding: '10px 16px', borderRadius: '6px', fontSize: '13px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  };
  return <div style={style}>{message}</div>;
};
