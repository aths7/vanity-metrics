import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  withTiming,
  useAnimatedStyle,
  Easing,
} from 'react-native-reanimated';
import { AppUsage, AppCategory } from '../domain/DopamineCalculator';

interface Props {
  app: AppUsage;
  maxMinutes: number;
  index?: number;
}

function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function categoryColor(category: AppCategory): string {
  switch (category) {
    case 'draining': return '#f87171';
    case 'intentional': return '#4ade80';
    case 'neutral': return '#888888';
  }
}

function categoryLabel(category: AppCategory): string {
  switch (category) {
    case 'draining': return 'Draining';
    case 'intentional': return 'Intentional';
    case 'neutral': return 'Neutral';
  }
}

export function AppUsageCard({ app, maxMinutes, index = 0 }: Props) {
  const barWidth = useSharedValue(0);
  const opacity = useSharedValue(0);
  const trackWidth = useSharedValue(0);

  useEffect(() => {
    const delay = index * 80;
    const pct = maxMinutes > 0 ? (app.minutes / maxMinutes) * 100 : 0;

    opacity.value = withTiming(1, {
      duration: 400,
      easing: Easing.out(Easing.ease),
    });

    barWidth.value = withTiming(pct, {
      duration: 800 + delay,
      easing: Easing.out(Easing.cubic),
    });
  }, [app.minutes, maxMinutes]);

  const animatedBarStyle = useAnimatedStyle(() => ({
    width: (barWidth.value / 100) * trackWidth.value,
  }));

  const animatedCardStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: (1 - opacity.value) * 10 }],
  }));

  const color = categoryColor(app.category);

  return (
    <Animated.View style={[styles.card, animatedCardStyle]}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{app.icon ?? '📱'}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.appName} numberOfLines={1}>
            {app.appName}
          </Text>
          <Text style={styles.time}>{formatMinutes(app.minutes)}</Text>
        </View>

        <View
          style={styles.barTrack}
          onLayout={(e) => { trackWidth.value = e.nativeEvent.layout.width; }}
        >
          <Animated.View
            style={[styles.barFill, animatedBarStyle, { backgroundColor: color }]}
          />
        </View>

        <View style={styles.badgeRow}>
          <View style={[styles.badge, { borderColor: color + '60' }]}>
            <Text style={[styles.badgeText, { color }]}>
              {categoryLabel(app.category)}
            </Text>
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#16161f',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#222230',
    padding: 14,
    marginBottom: 10,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#0D0D14',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 22,
  },
  content: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  appName: {
    color: '#eeeeee',
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  time: {
    color: '#888888',
    fontSize: 13,
    fontWeight: '500',
  },
  barTrack: {
    height: 4,
    backgroundColor: '#222230',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 8,
  },
  barFill: {
    height: '100%',
    borderRadius: 2,
  },
  badgeRow: {
    flexDirection: 'row',
  },
  badge: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
});
