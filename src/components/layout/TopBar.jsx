import React from 'react';

// Top application bar. Markup and styles are preserved exactly from the
// wireframe; only the hamburger toggles the sidebar via a prop callback.
export const TopBar = ({ styles, onToggleSidebar }) => (
  <div style={styles.topBar}>
    <div style={styles.topBarLeft}>
      <button style={styles.hamburger} onClick={onToggleSidebar}>☰</button>
      <div style={styles.logo}>
        <div style={styles.logoIcon}>E</div>
        <span style={styles.logoText}>Ebix</span>
      </div>
    </div>
    <div style={styles.topBarRight}>
      {/* <button style={{ ...styles.iconBtn, borderColor: '#86efac', color: '#16a34a' }}>
        🔔
        <span style={{ ...styles.badge, background: '#16a34a' }}>1</span>
      </button>
      <button style={{ ...styles.iconBtn, borderColor: '#fde68a', color: '#d97706' }}>
        📋
        <span style={{ ...styles.badge, background: '#d97706' }}>1</span>
      </button>
      <button style={{ ...styles.iconBtn }}>🛒<span style={{ ...styles.badge }}>0</span></button> */}
      <button style={{ ...styles.iconBtn, borderColor: '#c4b5fd', color: '#7c3aed' }}>👤</button>
      <button style={styles.avatarBtn}>VG</button>
    </div>
  </div>
);
