import React, { createContext, useContext } from 'react';
import { AppUsage, DopamineScore } from '../domain/DopamineCalculator';
import { useScreenTime } from '../hooks/useScreenTime';
import { useDopamineScore } from '../hooks/useDopamineScore';
import { ScreenTimeSource } from '../services/ScreenTimeService';

interface AppDataContextValue {
  apps: AppUsage[];
  score: DopamineScore;
  loading: boolean;
  error: string | null;
  source: ScreenTimeSource;
  sourceReason: string | null;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const { data, loading, error, source, reason } = useScreenTime();
  const score = useDopamineScore(data);

  return (
    <AppDataContext.Provider
      value={{ apps: data, score, loading, error, source, sourceReason: reason }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}
