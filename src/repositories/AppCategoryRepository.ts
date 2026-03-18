import { AppCategory } from '../domain/DopamineCalculator';

const DRAINING_APPS = [
  'tiktok',
  'instagram',
  'twitter',
  'x',
  'facebook',
  'snapchat',
  'reddit',
  'youtube shorts',
  'netflix',
  'hulu',
  'twitch',
  'youtube',
];

const INTENTIONAL_APPS = [
  'kindle',
  'duolingo',
  'calendar',
  'notion',
  'todoist',
  'forest',
  'headspace',
  'calm',
  'medisafe',
  'myfitnesspal',
  'strava',
  'books',
  'audible',
  'coursera',
  'udemy',
  'khan academy',
];

export class AppCategoryRepository {
  static getCategory(appName: string): AppCategory {
    const lower = appName.toLowerCase();
    if (DRAINING_APPS.some(d => lower.includes(d))) return 'draining';
    if (INTENTIONAL_APPS.some(i => lower.includes(i))) return 'intentional';
    return 'neutral';
  }
}
