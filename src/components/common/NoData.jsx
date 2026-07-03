import React from 'react';

// Reusable empty-state placeholder.
export const NoData = ({ message = 'No records found.' }) => {
  const styles = {
    wrap: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '40px', color: '#94a3b8', fontSize: '13px' },
    icon: { fontSize: '24px' },
  };
  return (
    <div style={styles.wrap}>
      <span style={styles.icon}>📭</span>
      <span>{message}</span>
    </div>
  );
};
