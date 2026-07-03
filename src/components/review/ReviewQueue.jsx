import React, { useState } from 'react';

const TODAY = new Date().toISOString().split('T')[0];

const CLIENT_OPTIONS = [
  'All',
  'OSBT Services LLC',
  'Test Subcontractor LLC',
  'Apex Roofing LLC',
  'Anchor Marine',
  'Eclipse Solar',
];

const QUEUE_OPTIONS = [
  { label: 'Active Queue',    value: 'Active Queue' },
  { label: 'Pending Review',  value: 'Pending Review' },
  { label: 'In Review',       value: 'In Review' },
  { label: 'Approved',        value: 'Approved' },
  { label: 'Rejected',        value: 'Rejected' },
  { label: 'All Statuses',    value: 'All Statuses' },
];

const JSON_OPTIONS = ['All', 'Exist', 'Not Exist'];

// Reads a value from a row by trying several candidate keys (case-insensitive),
// so the grid works regardless of the exact column casing returned by the
// listing_tblMailMessage stored procedure.
function pick(row, ...keys) {
  if (!row) return '';
  for (const k of keys) {
    if (row[k] !== undefined && row[k] !== null) return row[k];
  }
  const lower = {};
  Object.keys(row).forEach((k) => { lower[k.toLowerCase()] = row[k]; });
  for (const k of keys) {
    const v = lower[k.toLowerCase()];
    if (v !== undefined && v !== null) return v;
  }
  return '';
}

function getStatusBadge(status) {
  if (status === 'In Review')      return { label: 'In Review',      color: 'blue' };
  if (status === 'Pending Review') return { label: 'Pending Review', color: 'orange' };
  if (status === 'Approved')       return { label: 'Approved',       color: 'green' };
  if (status === 'Rejected')       return { label: 'Rejected',       color: 'gray' };
  return { label: status || '-', color: 'blue' };
}

const S = {
  container: {
    fontFamily: "'Segoe UI', Arial, sans-serif",
    backgroundColor: '#f8fafc',
    minHeight: '100%',
    padding: '16px 20px',
    overflowY: 'auto',
  },
  filterBar: {
    backgroundColor: '#ffffff',
    border: '1px solid #dde1e7',
    borderRadius: '6px',
    padding: '12px 16px',
    marginBottom: '14px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    gap: '12px',
  },
  filterGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
  },
  filterLabel: {
    fontSize: '10px',
    fontWeight: '700',
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  select: {
    height: '32px',
    padding: '0 8px',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    fontSize: '13px',
    backgroundColor: '#ffffff',
    color: '#374151',
    cursor: 'pointer',
    minWidth: '140px',
    outline: 'none',
  },
  dateInput: {
    height: '32px',
    padding: '0 8px',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    fontSize: '13px',
    backgroundColor: '#ffffff',
    color: '#374151',
    width: '130px',
    outline: 'none',
  },
  dateRangeInputs: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  dateRangeSep: {
    fontSize: '12px',
    color: '#6b7280',
    paddingBottom: '1px',
  },
  countSummary: {
    marginLeft: 'auto',
    fontSize: '13px',
    color: '#374151',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    paddingBottom: '1px',
  },
  countPill: (color) => ({
    background: color,
    borderRadius: '12px',
    padding: '2px 10px',
    fontSize: '12px',
    fontWeight: '700',
    color: '#fff',
  }),
  tableWrapper: {
    backgroundColor: '#ffffff',
    border: '1px solid #dde1e7',
    borderRadius: '6px',
    // Horizontal scroll so wide content never clips the last columns (Status/Action).
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '13px',
  },
  thead: { backgroundColor: '#dbeafe' },
  th: {
    padding: '10px 12px',
    color: '#1e40af',
    fontWeight: '700',
    textAlign: 'left',
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '0.4px',
    whiteSpace: 'nowrap',
    borderRight: '1px solid rgba(30,64,175,0.15)',
  },
  thLast: {
    padding: '10px 12px',
    color: '#1e40af',
    fontWeight: '700',
    textAlign: 'left',
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '0.4px',
    whiteSpace: 'nowrap',
  },
  tr: (index) => ({
    backgroundColor: index % 2 === 0 ? '#ffffff' : '#f9fafb',
    borderBottom: '1px solid #e5e7eb',
    transition: 'background-color 0.1s',
  }),
  td: {
    padding: '9px 12px',
    color: '#374151',
    verticalAlign: 'middle',
    borderRight: '1px solid #e5e7eb',
  },
  tdLast: {
    padding: '9px 12px',
    color: '#374151',
    verticalAlign: 'middle',
  },
  // Truncates long values (e.g. AttachmentPath) with an ellipsis so the row
  // stays a sensible width; full value shown on hover via the title attribute.
  tdTruncate: {
    padding: '9px 12px',
    color: '#374151',
    verticalAlign: 'middle',
    borderRight: '1px solid #e5e7eb',
    maxWidth: '240px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  docId: {
    fontFamily: 'monospace',
    fontSize: '12px',
    color: '#1d4ed8',
    fontWeight: '600',
  },
  badge: (color) => {
    const map = {
      green:  { bg: '#dcfce7', text: '#166534', border: '#bbf7d0' },
      yellow: { bg: '#fef9c3', text: '#854d0e', border: '#fef08a' },
      gray:   { bg: '#f3f4f6', text: '#6b7280', border: '#e5e7eb' },
      blue:   { bg: '#dbeafe', text: '#1e40af', border: '#bfdbfe' },
      orange: { bg: '#ffedd5', text: '#9a3412', border: '#fed7aa' },
    };
    const c = map[color] || map.gray;
    return {
      display: 'inline-block',
      padding: '2px 8px',
      borderRadius: '12px',
      fontSize: '11px',
      fontWeight: '600',
      backgroundColor: c.bg,
      color: c.text,
      border: `1px solid ${c.border}`,
      whiteSpace: 'nowrap',
    };
  },
  actionBtn: {
    height: '28px',
    padding: '0 12px',
    backgroundColor: '#1d4ed8',
    color: '#ffffff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  emptyRow: {
    textAlign: 'center',
    color: '#9ca3af',
    padding: '36px 12px',
    fontStyle: 'italic',
    fontSize: '13px',
  },
};

/**
 * ReviewQueue grid. Now bound to the DownloadCOI (listing_tblMailMessage) rows.
 * The Assign dropdown, its Action column, and the row checkboxes were removed;
 * the grid displays the eight mail-message columns only.
 */
export default function ReviewQueue({ documents = [], onClaim }) {
  // Filter bar is preserved for visual continuity. Server-side filtering for the
  // mail-message list can be wired later; the grid currently shows all rows
  // returned by DownloadCOI.
  const [filters, setFilters] = useState({
    clientName: 'All',
    queue:      'All Statuses',
    dateFrom:   TODAY,
    dateTo:     TODAY,
    json:       'All',
  });

  const rows = documents;

  const set = (field, value) => setFilters((prev) => ({ ...prev, [field]: value }));

  return (
    <div style={S.container}>

      {/* Filter Bar */}
      <div style={S.filterBar}>

        <div style={S.filterGroup}>
          <span style={S.filterLabel}>Client Name</span>
          <select style={S.select} value={filters.clientName}
            onChange={(e) => set('clientName', e.target.value)}>
            {CLIENT_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>

        <div style={S.filterGroup}>
          <span style={S.filterLabel}>Queue</span>
          <select style={S.select} value={filters.queue}
            onChange={(e) => set('queue', e.target.value)}>
            {QUEUE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        <div style={S.filterGroup}>
          <span style={S.filterLabel}>Date Received</span>
          <div style={S.dateRangeInputs}>
            <input type="date" style={S.dateInput} value={filters.dateFrom}
              onChange={(e) => set('dateFrom', e.target.value)} />
            <span style={S.dateRangeSep}>to</span>
            <input type="date" style={S.dateInput} value={filters.dateTo}
              onChange={(e) => set('dateTo', e.target.value)} />
          </div>
        </div>

        <div style={S.filterGroup}>
          <span style={S.filterLabel}>JSON</span>
          <select style={{ ...S.select, minWidth: '110px' }} value={filters.json}
            onChange={(e) => set('json', e.target.value)}>
            {JSON_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>

        <div style={S.countSummary}>
          <span style={S.countPill('#1d4ed8')}>{rows.length}</span>
          <span style={{ color: '#6b7280', fontWeight: '400' }}>
            Message{rows.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Grid */}
      <div style={S.tableWrapper}>
        <table style={S.table}>
          <thead style={S.thead}>
            <tr>
              <th style={S.th}>MailMessageId</th>
              <th style={S.th}>ClientEmailID</th>
              <th style={S.th}>FROM</th>
              <th style={S.th}>MailDate</th>
              <th style={S.th}>AttachmentCount</th>
              <th style={S.th}>Status</th>
              <th style={S.thLast}>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={7} style={S.emptyRow}>
                  No mail messages found.
                </td>
              </tr>
            ) : (
              rows.map((row, index) => {
                const mailMessageId = pick(row, 'MailMessageId', 'MailMessageID');
                const status = getStatusBadge(pick(row, 'Status'));
                return (
                  <tr key={mailMessageId || index} style={S.tr(index)}>
                    <td style={S.td}>
                      <span style={S.docId}>{mailMessageId}</span>
                    </td>
                    <td style={S.td}>{pick(row, 'ClientEmailID', 'ClientEmailId')}</td>
                    <td style={S.td}>{pick(row, 'From', 'FROM', 'MailFrom', 'FromEmail')}</td>
                    <td style={S.td}>{pick(row, 'MailDate')}</td>
                    <td style={S.td}>{pick(row, 'AttachmentCount')}</td>
                    <td style={S.td}>
                      <span style={S.badge(status.color)}>{status.label}</span>
                    </td>
                    <td style={S.tdLast}>
                      <button style={S.actionBtn}
                        onClick={() => onClaim && onClaim(row, mailMessageId)}>
                        Claim
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
