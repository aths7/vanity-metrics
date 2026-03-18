import { NativeModules, Platform } from 'react-native';
import { AppUsage } from '../domain/DopamineCalculator';
import { AppCategoryRepository } from '../repositories/AppCategoryRepository';

// Mock data for demo mode
const MOCK_DATA: Omit<AppUsage, 'category'>[] = [
  { appName: 'Kindle', bundleId: 'com.amazon.kindle', minutes: 58, icon: '📚' },
  { appName: 'Twitter / X', bundleId: 'com.twitter.twitter', minutes: 44, icon: '🐦' },
  { appName: 'Slack', bundleId: 'com.tinyspeck.slack', minutes: 38, icon: '💬' },
  { appName: 'Instagram', bundleId: 'com.instagram.instagram', minutes: 24, icon: '📸' },
  { appName: 'Notion', bundleId: 'notion.id', minutes: 32, icon: '📝' },
  { appName: 'YouTube', bundleId: 'com.google.youtube', minutes: 18, icon: '▶️' },
  { appName: 'Maps', bundleId: 'com.apple.maps', minutes: 8, icon: '🗺️' },
  { appName: 'Duolingo', bundleId: 'com.duolingo.duolingo', minutes: 22, icon: '🦜' },
];

interface NativeUsageApp {
  appName: string;
  bundleId: string;
  minutes: number;
  icon?: string;
}

interface NativeScreenTimeModule {
  isAvailable?: () => Promise<boolean> | boolean;
  requestPermission?: () => Promise<boolean>;
  getTodayUsage?: () => Promise<NativeUsageApp[]>;
}

export type ScreenTimeSource =
  | 'native'
  | 'demo'
  | 'unavailable';

export interface ScreenTimeResult {
  apps: AppUsage[];
  source: ScreenTimeSource;
  reason: string | null;
}

function mapApps(apps: NativeUsageApp[]): AppUsage[] {
  return apps.map(app => ({
    ...app,
    category: AppCategoryRepository.getCategory(app.appName),
  }));
}

function getNativeScreenTimeModule(): NativeScreenTimeModule | null {
  const module = NativeModules.ScreenTimeModule as NativeScreenTimeModule | undefined;
  return module ?? null;
}

function getUnavailableReason(): string {
  if (Platform.OS === 'ios') {
    return 'Real iOS Screen Time data requires a custom native build and Apple Screen Time entitlements.';
  }

  if (Platform.OS === 'android') {
    return 'Real Android usage data requires a native UsageStats module and user-granted Usage Access permission.';
  }

  return 'Real usage data is only available through native mobile APIs.';
}

function getDemoApps(): AppUsage[] {
  return mapApps(MOCK_DATA);
}

export class ScreenTimeService {
  static async requestPermission(): Promise<{
    granted: boolean;
    source: ScreenTimeSource;
    reason: string | null;
  }> {
    const nativeModule = getNativeScreenTimeModule();

    if (!nativeModule?.requestPermission) {
      return {
        granted: false,
        source: 'unavailable',
        reason: getUnavailableReason(),
      };
    }

    try {
      const granted = await nativeModule.requestPermission();
      return {
        granted,
        source: granted ? 'native' : 'unavailable',
        reason: granted ? null : 'Permission was not granted.',
      };
    } catch (error) {
      return {
        granted: false,
        source: 'unavailable',
        reason: error instanceof Error ? error.message : 'Permission request failed.',
      };
    }
  }

  static async fetchTodayUsage(): Promise<ScreenTimeResult> {
    await new Promise(r => setTimeout(r, 800));

    const nativeModule = getNativeScreenTimeModule();

    if (nativeModule?.getTodayUsage) {
      try {
        const apps = await nativeModule.getTodayUsage();
        if (apps?.length) {
          return {
            apps: mapApps(apps),
            source: 'native',
            reason: null,
          };
        }

        return {
          apps: [],
          source: 'native',
          reason: 'No usage data was returned for today.',
        };
      } catch (error) {
        return {
          apps: getDemoApps(),
          source: 'demo',
          reason:
            error instanceof Error
              ? `Native screen time fetch failed: ${error.message}`
              : 'Native screen time fetch failed.',
        };
      }
    }

    return {
      apps: getDemoApps(),
      source: 'demo',
      reason: getUnavailableReason(),
    };
  }

  static async fetchWeeklyScores(): Promise<
    { day: string; score: number; date: string }[]
  > {
    await new Promise(r => setTimeout(r, 400));
    return [
      { day: 'Sat', score: 60, date: 'Mar 8' },
      { day: 'Sun', score: 65, date: 'Mar 9' },
      { day: 'Mon', score: 80, date: 'Mar 10' },
      { day: 'Tue', score: 70, date: 'Mar 11' },
      { day: 'Wed', score: 75, date: 'Mar 12' },
      { day: 'Thu', score: 65, date: 'Mar 13' },
      { day: 'Fri', score: 74, date: 'Mar 14' },
    ];
  }
}
