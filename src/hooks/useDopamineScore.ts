import { useMemo } from 'react';
import { AppUsage, DopamineCalculator, DopamineScore } from '../domain/DopamineCalculator';

export function useDopamineScore(apps: AppUsage[]): DopamineScore {
  return useMemo(() => DopamineCalculator.calculate(apps), [apps]);
}
