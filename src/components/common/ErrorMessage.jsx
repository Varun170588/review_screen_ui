import React from 'react';

// Reusable error panel with an optional retry action.
export const ErrorMessage = ({ message = 'Something went wrong.', onRetry }) => {
  const styles = {
    wrap: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '40px', color: '#b91c1c', fontSize: '13px' },
    icon: { fontSize: '24px' },
    btn: { padding: '6px 14px', background: '#1d4ed8', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: 500 },
  };
  return (
    <div style={styles.wrap}>
      <span style={styles.icon}>⚠️</span>
      <span>{message}</span>
      {onRetry && <button style={styles.btn} onClick={onRetry}>Retry</button>}
    </div>
  );
};
