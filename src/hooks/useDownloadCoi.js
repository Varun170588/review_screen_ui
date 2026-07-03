import { useCallback, useEffect, useState } from 'react';
import { downloadCoi } from '../services/downloadCoiService.js';

// ---------------------------------------------------------------------------
// useDownloadCoi - loads COI mail messages once on mount and exposes
// { rows, loading, error, reload }. Keeps the data-fetching concern out of the
// component. Future screens reuse this pattern: one hook per service call.
// ---------------------------------------------------------------------------
export const useDownloadCoi = (params = {}) => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await downloadCoi(params);
      setRows(data);
    } catch (err) {
      console.error('[useDownloadCoi] Failed to load COI mail messages.', err);
      setError('Unable to load data. Please try again.');
      setRows([]);
    } finally {
      setLoading(false);
    }
    // Load once on mount; params captured at first render (stable for this screen).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { rows, loading, error, reload: load };
};
