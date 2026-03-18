import { useState, useEffect } from 'react';
import { AppUsage } from '../domain/DopamineCalculator';
import {
  ScreenTimeService,
  ScreenTimeSource,
} from '../services/ScreenTimeService';

export function useScreenTime() {
  const [data, setData] = useState<AppUsage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<ScreenTimeSource>('demo');
  const [reason, setReason] = useState<string | null>(null);

  useEffect(() => {
    ScreenTimeService.fetchTodayUsage()
      .then(result => {
        setData(result.apps);
        setSource(result.source);
        setReason(result.reason);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error, source, reason };
}
