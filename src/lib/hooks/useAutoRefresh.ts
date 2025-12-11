import { useEffect } from 'react';

/**
 * Hook untuk auto-refresh data dengan interval tertentu
 * Berguna untuk sync data real-time antara admin dan public pages
 * @param callback - Function yang akan dijalankan setiap interval
 * @param interval - Interval dalam milliseconds (default: 5000ms = 5 detik)
 */
export function useAutoRefresh(
  callback: () => Promise<void> | void,
  interval: number = 5000
) {
  useEffect(() => {
    // Set interval untuk auto-refresh
    const refreshInterval = setInterval(() => {
      callback();
    }, interval);

    // Cleanup interval saat component unmount
    return () => clearInterval(refreshInterval);
  }, [callback, interval]);
}
