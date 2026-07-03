import React from 'react';
import { useNavigate } from 'react-router-dom';

// 404 page (route "*").
export const NotFoundPage = () => {
  const navigate = useNavigate();
  const styles = {
    wrap: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', height: '100%', color: '#334155' },
    code: { fontSize: '56px', fontWeight: 700, color: '#1e40af', letterSpacing: '-1px' },
    text: { fontSize: '14px', color: '#64748b' },
    btn: { marginTop: '8px', padding: '8px 18px', background: '#1d4ed8', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '13px', fontWeight: 500 },
  };
  return (
    <div style={styles.wrap}>
      <div style={styles.code}>404</div>
      <div style={styles.text}>The page you are looking for was not found.</div>
      <button style={styles.btn} onClick={() => navigate('/')}>Back to Review Queue</button>
    </div>
  );
};
