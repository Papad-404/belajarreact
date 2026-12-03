import { createContext, useContext, useEffect, useState } from 'react';
import { getNetworkRecords } from '../utils/supabase';

const NetworkContext = createContext(null);

export function NetworkProvider({ children }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    getNetworkRecords()
      .then((rows) => {
        if (active) setRecords(rows);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Gagal ambil data');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <NetworkContext.Provider value={{ records, loading, error }}>
      {children}
    </NetworkContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useNetwork() {
  const ctx = useContext(NetworkContext);
  if (!ctx) {
    throw new Error('useNetwork harus dipakai di dalam NetworkProvider');
  }
  return ctx;
}