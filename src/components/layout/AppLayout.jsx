import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { TopBar } from './TopBar.jsx';
import { Sidebar } from './Sidebar.jsx';
import { getLayoutStyles } from './layoutStyles.js';

// Shared application shell: top bar + sidebar + routed content (<Outlet/>).
// This replaces the wireframe's App.js chrome. Every route renders inside here,
// so the frame is defined once. Sidebar collapse is local UI state.
export const AppLayout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const styles = getLayoutStyles(sidebarCollapsed);

  return (
    <div style={styles.app}>
      <TopBar styles={styles} onToggleSidebar={() => setSidebarCollapsed((p) => !p)} />
      <div style={styles.body}>
        <Sidebar styles={styles} sidebarCollapsed={sidebarCollapsed} />
        <div style={styles.main}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};
