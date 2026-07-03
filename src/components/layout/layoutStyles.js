// ---------------------------------------------------------------------------
// Layout style objects - copied EXACTLY from the original wireframe App.js `s`
// object so the top bar and sidebar stay pixel-identical. Kept as a function
// because the sidebar width depends on the collapsed state (as in the original).
//
// Architecture note: the wireframe used inline styles throughout. To guarantee a
// pixel-perfect conversion we preserve those exact style values, but extract them
// into this dedicated module so the layout components stay small and readable.
// ---------------------------------------------------------------------------
export const getLayoutStyles = (sidebarCollapsed) => ({
  app: { display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', fontFamily: "'Inter', 'Segoe UI', sans-serif" },
  topBar: {
    background: '#fff',
    borderBottom: '1px solid #e2e8f0',
    padding: '0 16px',
    height: '48px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexShrink: 0,
    zIndex: 100,
    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
  },
  topBarLeft: { display: 'flex', alignItems: 'center', gap: '12px' },
  hamburger: { background: 'none', border: 'none', fontSize: '18px', color: '#64748b', padding: '4px', cursor: 'pointer' },
  logo: { display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' },
  logoIcon: {
    width: '28px', height: '28px', background: 'linear-gradient(135deg, #1e40af, #3b82f6)',
    borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: '#fff', fontSize: '12px', fontWeight: '700',
  },
  logoText: { fontSize: '18px', fontWeight: '700', color: '#1e40af', letterSpacing: '-0.5px' },
  topBarRight: { display: 'flex', alignItems: 'center', gap: '8px' },
  iconBtn: {
    position: 'relative', background: 'none', border: '1px solid #e2e8f0',
    borderRadius: '50%', width: '32px', height: '32px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '14px', color: '#64748b', cursor: 'pointer',
  },
  badge: {
    position: 'absolute', top: '-4px', right: '-4px',
    background: '#ef4444', color: '#fff', borderRadius: '50%',
    width: '16px', height: '16px', fontSize: '9px',
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700',
  },
  avatarBtn: {
    width: '32px', height: '32px', borderRadius: '50%',
    background: 'linear-gradient(135deg, #e11d48, #f43f5e)',
    border: 'none', color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer',
  },
  body: { display: 'flex', flex: 1, overflow: 'hidden' },
  sidebar: {
    width: sidebarCollapsed ? '54px' : '200px',
    minWidth: sidebarCollapsed ? '54px' : '200px',
    background: '#fff',
    borderRight: '1px solid #e2e8f0',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    transition: 'width 0.2s, min-width 0.2s',
    flexShrink: 0,
  },
  sidebarInner: { width: '200px', display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' },
  sidebarRail: { width: '54px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', padding: '10px 0', height: '100%', overflowY: 'auto' },
  railItem: { width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', cursor: 'pointer', color: '#64748b', borderLeft: '3px solid transparent', fontSize: '18px' },
  railItemActive: { width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', cursor: 'pointer', background: '#eff6ff', borderLeft: '3px solid #1d4ed8', fontSize: '18px' },
  searchBox: { padding: '12px', borderBottom: '1px solid #f1f5f9' },
  searchHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px', fontWeight: '600', color: '#374151' },
  searchSelect: { width: '100%', padding: '5px 8px', border: '1px solid #d1d5db', borderRadius: '5px', fontSize: '11px', color: '#374151', background: '#fff', marginBottom: '6px' },
  searchInput: { width: '100%', padding: '5px 8px', border: '1px solid #d1d5db', borderRadius: '5px', fontSize: '11px', background: '#fff', marginBottom: '6px' },
  searchBtn: { width: '100%', padding: '6px', background: '#1d4ed8', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '12px', fontWeight: '500', cursor: 'pointer' },
  recentLabel: { padding: '8px 12px', fontSize: '11px', color: '#9ca3af' },
  recentItem: { padding: '4px 12px 4px 20px', fontSize: '11px', color: '#374151', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' },
  tabRow: { display: 'flex', borderBottom: '1px solid #e2e8f0', padding: '0 8px', marginTop: '4px' },
  tab: { flex: 1, padding: '8px 4px', fontSize: '11px', fontWeight: '500', background: 'none', border: 'none', borderBottom: '2px solid transparent', color: '#6b7280', cursor: 'pointer', textAlign: 'center' },
  tabActive: { flex: 1, padding: '8px 4px', fontSize: '11px', fontWeight: '600', background: 'none', border: 'none', borderBottom: '2px solid #1d4ed8', color: '#1d4ed8', cursor: 'pointer', textAlign: 'center' },
  navSection: { padding: '8px 0' },
  navLabel: { padding: '6px 12px 3px', fontSize: '10px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.5px' },
  navItem: { display: 'flex', alignItems: 'center', gap: '8px', padding: '7px 12px', fontSize: '12px', color: '#374151', cursor: 'pointer', borderLeft: '3px solid transparent', transition: 'all 0.15s' },
  navItemActive: { display: 'flex', alignItems: 'center', gap: '8px', padding: '7px 12px', fontSize: '12px', color: '#1d4ed8', cursor: 'pointer', borderLeft: '3px solid #1d4ed8', background: '#eff6ff', fontWeight: '600', transition: 'all 0.15s' },
  navIcon: { fontSize: '14px', width: '18px', textAlign: 'center' },
  reviewNavItem: {
    display: 'flex', alignItems: 'center', gap: '8px',
    padding: '8px 12px', fontSize: '12px', fontWeight: '600',
    cursor: 'pointer', borderLeft: '3px solid transparent', transition: 'all 0.15s',
  },
  main: { flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' },
});
