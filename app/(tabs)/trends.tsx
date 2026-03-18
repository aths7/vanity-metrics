import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  withTiming,
  useAnimatedStyle,
  Easing,
} from 'react-native-reanimated';
import { useAppData } from '../../src/context/AppDataContext';
import { CategoryBreakdown } from '../../src/components/CategoryBreakdown';
import { ScreenTimeService } from '../../src/services/ScreenTimeService';

interface DayScore {
  day: string;
  score: number;
  date: string;
}

function scoreColor(score: number): string {
  if (score >= 75) return '#4ade80';
  if (score >= 55) return '#F59E0B';
  if (score >= 30) return '#F59E0B';
  return '#f87171';
}

interface BarProps {
  item: DayScore;
  maxScore: number;
  isToday: boolean;
  index: number;
}

function Bar({ item, maxScore, isToday, index }: BarProps) {
  const height = useSharedValue(0);

  useEffect(() => {
    height.value = withTiming((item.score / maxScore) * 140, {
      duration: 700 + index * 60,
      easing: Easing.out(Easing.cubic),
    });
  }, [item.score]);

  const animatedStyle = useAnimatedStyle(() => ({
    height: height.value,
  }));

  const color = isToday ? '#6C4DFF' : scoreColor(item.score);

  return (
    <View style={barStyles.col}>
      <Text style={barStyles.scoreLabel}>{item.score}</Text>
      <View style={barStyles.track}>
        <Animated.View
          style={[
            barStyles.fill,
            animatedStyle,
            {
              backgroundColor: color,
              shadowColor: color,
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: isToday ? 0.7 : 0.3,
              shadowRadius: isToday ? 8 : 4,
            },
          ]}
        />
      </View>
      <Text style={[barStyles.dayLabel, isToday && barStyles.dayLabelToday]}>
        {item.day}
      </Text>
      <Text style={barStyles.dateLabel}>{item.date}</Text>
    </View>
  );
}

const barStyles = StyleSheet.create({
  col: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  track: {
    width: '60%',
    height: 140,
    backgroundColor: '#222230',
    borderRadius: 6,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  fill: {
    width: '100%',
    borderRadius: 6,
  },
  scoreLabel: {
    color: '#888888',
    fontSize: 10,
    fontWeight: '600',
  },
  dayLabel: {
    color: '#888888',
    fontSize: 11,
    fontWeight: '600',
  },
  dayLabelToday: {
    color: '#6C4DFF',
  },
  dateLabel: {
    color: '#555555',
    fontSize: 9,
  },
});

const SEGMENTS = ['Week', 'Month', 'Custom'];

export default function TrendsScreen() {
  const { score, loading } = useAppData();
  const [weeklyData, setWeeklyData] = useState<DayScore[]>([]);
  const [weeklyLoading, setWeeklyLoading] = useState(true);
  const [segment, setSegment] = useState(0);

  useEffect(() => {
    ScreenTimeService.fetchWeeklyScores()
      .then(setWeeklyData)
      .finally(() => setWeeklyLoading(false));
  }, []);

  const avgScore =
    weeklyData.length > 0
      ? Math.round(weeklyData.reduce((s, d) => s + d.score, 0) / weeklyData.length)
      : 0;
  const bestDay = weeklyData.reduce(
    (best, d) => (d.score > (best?.score ?? 0) ? d : best),
    weeklyData[0]
  );
  const worstDay = weeklyData.reduce(
    (worst, d) => (d.score < (worst?.score ?? 999) ? d : worst),
    weeklyData[0]
  );

  const maxScore = weeklyData.length > 0 ? Math.max(...weeklyData.map(d => d.score)) : 100;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Weekly Trends</Text>
          <Text style={styles.dateRange}>Mar 8 – 14, 2026</Text>
        </View>

        {/* Segment Control */}
        <View style={styles.segmented}>
          {SEGMENTS.map((s, i) => (
            <TouchableOpacity
              key={s}
              style={[styles.segment, segment === i && styles.segmentActive]}
              onPress={() => setSegment(i)}
            >
              <Text
                style={[
                  styles.segmentText,
                  segment === i && styles.segmentTextActive,
                ]}
              >
                {s}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Bar Chart */}
        <View style={styles.chartCard}>
          {weeklyLoading ? (
            <View style={styles.chartLoading}>
              <ActivityIndicator color="#6C4DFF" />
            </View>
          ) : (
            <View style={styles.barsRow}>
              {weeklyData.map((item, index) => (
                <Bar
                  key={item.day}
                  item={item}
                  maxScore={maxScore}
                  isToday={index === weeklyData.length - 1}
                  index={index}
                />
              ))}
            </View>
          )}
        </View>

        {/* Summary Cards */}
        {!weeklyLoading && (
          <View style={styles.summaryRow}>
            <View style={[styles.summaryCard, styles.summaryCardAmber]}>
              <Text style={styles.summaryIcon}>📊</Text>
              <Text style={[styles.summaryValue, { color: '#F59E0B' }]}>
                {avgScore}
              </Text>
              <Text style={styles.summaryLabel}>Avg Score</Text>
            </View>
            <View style={[styles.summaryCard, styles.summaryCardGreen]}>
              <Text style={styles.summaryIcon}>🏆</Text>
              <Text style={[styles.summaryValue, { color: '#4ade80' }]}>
                {bestDay?.score ?? '—'}
              </Text>
              <Text style={styles.summaryLabel}>
                Best {bestDay?.day ?? ''}
              </Text>
            </View>
            <View style={[styles.summaryCard, styles.summaryCardRed]}>
              <Text style={styles.summaryIcon}>📉</Text>
              <Text style={[styles.summaryValue, { color: '#f87171' }]}>
                {worstDay?.score ?? '—'}
              </Text>
              <Text style={styles.summaryLabel}>
                Worst {worstDay?.day ?? ''}
              </Text>
            </View>
          </View>
        )}

        {/* Category Breakdown */}
        {!loading && <CategoryBreakdown score={score} />}

        {/* Streak Card */}
        <View style={styles.streakCard}>
          <View style={styles.streakLeft}>
            <Text style={styles.streakEmoji}>🔥</Text>
            <View>
              <Text style={styles.streakTitle}>3-Day Streak</Text>
              <Text style={styles.streakSubtitle}>
                Balanced or better for 3 consecutive days
              </Text>
            </View>
          </View>
          <View style={styles.streakBadge}>
            <Text style={styles.streakBadgeText}>3</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#0D0D14',
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  header: {
    paddingTop: 20,
    marginBottom: 16,
  },
  title: {
    color: '#eeeeee',
    fontSize: 26,
    fontWeight: '800',
  },
  dateRange: {
    color: '#888888',
    fontSize: 13,
    marginTop: 4,
  },
  segmented: {
    flexDirection: 'row',
    backgroundColor: '#16161f',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#222230',
    padding: 4,
    marginBottom: 16,
  },
  segment: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 9,
  },
  segmentActive: {
    backgroundColor: '#6C4DFF',
  },
  segmentText: {
    color: '#888888',
    fontSize: 13,
    fontWeight: '600',
  },
  segmentTextActive: {
    color: '#ffffff',
  },
  chartCard: {
    backgroundColor: '#16161f',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#222230',
    padding: 16,
    marginBottom: 16,
  },
  chartLoading: {
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 200,
    gap: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#16161f',
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    alignItems: 'center',
    gap: 4,
  },
  summaryCardAmber: {
    borderColor: '#F59E0B40',
  },
  summaryCardGreen: {
    borderColor: '#4ade8040',
  },
  summaryCardRed: {
    borderColor: '#f8717140',
  },
  summaryIcon: {
    fontSize: 20,
  },
  summaryValue: {
    fontSize: 22,
    fontWeight: '800',
  },
  summaryLabel: {
    color: '#888888',
    fontSize: 11,
    fontWeight: '500',
    textAlign: 'center',
  },
  streakCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#16161f',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F59E0B30',
    padding: 16,
    marginBottom: 16,
  },
  streakLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  streakEmoji: {
    fontSize: 28,
  },
  streakTitle: {
    color: '#eeeeee',
    fontSize: 16,
    fontWeight: '700',
  },
  streakSubtitle: {
    color: '#888888',
    fontSize: 12,
    marginTop: 2,
  },
  streakBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F59E0B20',
    borderWidth: 1.5,
    borderColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakBadgeText: {
    color: '#F59E0B',
    fontSize: 18,
    fontWeight: '800',
  },
});
