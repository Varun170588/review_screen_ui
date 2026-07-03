import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// Left navigation. Markup/styles preserved exactly from the wireframe. The only
// behavioural change: navigation uses React Router (useNavigate) and the active
// state is derived from the current route (useLocation) instead of a
// `currentScreen` state variable.
export const Sidebar = ({ styles, sidebarCollapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  // Route-derived active flags (equivalent to the wireframe's getActiveNav()).
  const isReviewActive = path === '/' || path.startsWith('/review');
  const isHistoryActive = path.startsWith('/history');

  // "View" section items (matches the original navItems list).
  const navItems = [
    { id: 'insured', label: 'Insured', icon: '👥', to: null },
    { id: 'notes', label: 'Notes', icon: '📝', to: null },
    { id: 'history', label: 'History', icon: '🕐', to: '/history' },
    { id: 'deficiencies', label: 'Deficiencies', icon: '⚠️', to: null },
    { id: 'coverages', label: 'Coverages', icon: '🛡', to: null },
  ];
  const getActiveNav = () => (isHistoryActive ? 'history' : 'review');

  return (
    <div style={styles.sidebar}>
      {sidebarCollapsed ? (
        <div style={styles.sidebarRail}>
          {[
            { id: 'review', icon: '📋', label: 'Review', onClick: () => navigate('/'), active: isReviewActive },
            { id: 'insured', icon: '👥', label: 'Insured', onClick: () => {}, active: false },
            { id: 'notes', icon: '📝', label: 'Notes', onClick: () => {}, active: false },
            { id: 'history', icon: '🕐', label: 'History', onClick: () => navigate('/history'), active: isHistoryActive },
            { id: 'deficiencies', icon: '⚠️', label: 'Deficiencies', onClick: () => {}, active: false },
            { id: 'coverages', icon: '🛡', label: 'Coverages', onClick: () => {}, active: false },
          ].map((item) => (
            <div key={item.id} title={item.label} onClick={item.onClick}
              style={item.active ? styles.railItemActive : styles.railItem}>
              {item.icon}
            </div>
          ))}
        </div>
      ) : (
        <div style={styles.sidebarInner}>
          {/* Search section */}
          <div style={styles.searchBox}>
            <div style={styles.searchHeader}>
              <span>Search</span>
              <span style={{ color: '#9ca3af', cursor: 'pointer' }}>∧</span>
            </div>
            <select style={styles.searchSelect}>
              <option>Insured Name</option>
              <option>Account Number</option>
              <option>Document ID</option>
            </select>
            <input style={styles.searchInput} placeholder="Search..." defaultValue="Test Insured (0000000000)" />
            <button style={styles.searchBtn}>Search</button>
          </div>

          {/* Recent */}
          <div style={styles.recentLabel}>Recent</div>
          <div style={{ ...styles.recentItem, background: '#eff6ff', color: '#1d4ed8', fontWeight: '500' }}>
            ▾ Test Insured (000...)
          </div>

          {/* Tabs */}
          <div style={styles.tabRow}>
            <button style={styles.tabActive}>Insured Tasks</button>
            <button style={styles.tab}>Admin Tools</button>
          </div>

          {/* Review nav item - prominent */}
          <div style={styles.navSection}>
            <div
              style={isReviewActive
                ? { ...styles.reviewNavItem, color: '#1d4ed8', background: '#eff6ff', borderLeft: '3px solid #1d4ed8' }
                : { ...styles.reviewNavItem, color: '#374151', background: 'none', borderLeft: '3px solid transparent' }}
              onClick={() => navigate('/')}
            >
              <span style={styles.navIcon}>📋</span>
              Review
            </div>
          </div>

          {/* View section */}
          {/* <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '4px' }}>
            <div style={styles.navLabel}>View</div>
            {navItems.map((item) => (
              <div
                key={item.id}
                style={getActiveNav() === item.id ? styles.navItemActive : styles.navItem}
                onClick={() => item.to && navigate(item.to)}
              >
                <span style={styles.navIcon}>{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div> */}
        </div>
      )}
    </div>
  );
};
