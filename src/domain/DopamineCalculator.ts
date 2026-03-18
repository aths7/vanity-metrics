export type AppCategory = 'draining' | 'neutral' | 'intentional';

export interface AppUsage {
  appName: string;
  bundleId: string;
  minutes: number;
  category: AppCategory;
  icon?: string;
}

export interface DopamineScore {
  score: number;
  label: 'Depleted' | 'Low' | 'Balanced' | 'Thriving';
  drainingMinutes: number;
  intentionalMinutes: number;
  neutralMinutes: number;
  totalMinutes: number;
}

export class DopamineCalculator {
  static calculate(apps: AppUsage[]): DopamineScore {
    const totalMinutes = apps.reduce((sum, a) => sum + a.minutes, 0);
    const drainingMinutes = apps
      .filter(a => a.category === 'draining')
      .reduce((sum, a) => sum + a.minutes, 0);
    const intentionalMinutes = apps
      .filter(a => a.category === 'intentional')
      .reduce((sum, a) => sum + a.minutes, 0);
    const neutralMinutes = apps
      .filter(a => a.category === 'neutral')
      .reduce((sum, a) => sum + a.minutes, 0);

    const rawScore =
      totalMinutes === 0 ? 50 : 100 - (drainingMinutes / totalMinutes) * 100;
    const score = Math.round(Math.max(0, Math.min(100, rawScore)));

    let label: DopamineScore['label'];
    if (score < 30) label = 'Depleted';
    else if (score < 55) label = 'Low';
    else if (score < 75) label = 'Balanced';
    else label = 'Thriving';

    return {
      score,
      label,
      drainingMinutes,
      intentionalMinutes,
      neutralMinutes,
      totalMinutes,
    };
  }
}
