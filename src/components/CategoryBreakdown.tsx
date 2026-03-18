import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  withTiming,
  useAnimatedStyle,
  Easing,
} from 'react-native-reanimated';
import { DopamineScore } from '../domain/DopamineCalculator';

interface Props {
  score: DopamineScore;
}

function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

interface BarRowProps {
  label: string;
  minutes: number;
  total: number;
  color: string;
  delay?: number;
}

function BarRow({ label, minutes, total, color, delay = 0 }: BarRowProps) {
  const barWidth = useSharedValue(0);
  const trackWidth = useSharedValue(0);

  useEffect(() => {
    const pct = total > 0 ? (minutes / total) * 100 : 0;
    barWidth.value = withTiming(pct, {
      duration: 900,
      easing: Easing.out(Easing.cubic),
    });
  }, [minutes, total]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: (barWidth.value / 100) * trackWidth.value,
  }));

  const percentage = total > 0 ? Math.round((minutes / total) * 100) : 0;

  return (
    <View style={styles.row}>
      <View style={styles.labelRow}>
        <View style={[styles.dot, { backgroundColor: color }]} />
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.time}>{formatMinutes(minutes)}</Text>
        <Text style={[styles.pct, { color }]}>{percentage}%</Text>
      </View>
      <View
        style={styles.track}
        onLayout={(e) => { trackWidth.value = e.nativeEvent.layout.width; }}
      >
        <Animated.View
          style={[styles.fill, animatedStyle, { backgroundColor: color }]}
        />
      </View>
    </View>
  );
}

export function CategoryBreakdown({ score }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Category Breakdown</Text>
      <BarRow
        label="Intentional"
        minutes={score.intentionalMinutes}
        total={score.totalMinutes}
        color="#4ade80"
        delay={0}
      />
      <BarRow
        label="Neutral"
        minutes={score.neutralMinutes}
        total={score.totalMinutes}
        color="#888888"
        delay={100}
      />
      <BarRow
        label="Draining"
        minutes={score.drainingMinutes}
        total={score.totalMinutes}
        color="#f87171"
        delay={200}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#16161f',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#222230',
    padding: 16,
    marginBottom: 16,
  },
  title: {
    color: '#eeeeee',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  row: {
    marginBottom: 14,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  label: {
    color: '#eeeeee',
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
  },
  time: {
    color: '#888888',
    fontSize: 13,
    marginRight: 8,
  },
  pct: {
    fontSize: 13,
    fontWeight: '700',
    minWidth: 36,
    textAlign: 'right',
  },
  track: {
    height: 6,
    backgroundColor: '#222230',
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 3,
  },
});
