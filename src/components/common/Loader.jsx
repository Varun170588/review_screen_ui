import React from 'react';

// Reusable loading indicator. Use while awaiting API data.
export const Loader = ({ label = 'Loading...' }) => {
  const styles = {
    wrap: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '40px', color: '#64748b', fontSize: '13px' },
    spinner: { width: '28px', height: '28px', border: '3px solid #e2e8f0', borderTopColor: '#1d4ed8', borderRadius: '50%', animation: 'coi-spin 0.8s linear infinite' },
  };
  return (
    <div style={styles.wrap}>
      {/* keyframes injected once; harmless if repeated */}
      <style>{'@keyframes coi-spin { to { transform: rotate(360deg); } }'}</style>
      <div style={styles.spinner} />
      <span>{label}</span>
    </div>
  );
};
