import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAppData } from '../../src/context/AppDataContext';
import { DopamineMeter } from '../../src/components/DopamineMeter';
import { AppUsageCard } from '../../src/components/AppUsageCard';
import { CategoryBreakdown } from '../../src/components/CategoryBreakdown';
import { InsightBanner } from '../../src/components/InsightBanner';

function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export default function HomeScreen() {
  const { apps, score, loading, source, sourceReason } = useAppData();

  const maxMinutes = apps.length > 0 ? Math.max(...apps.map(a => a.minutes)) : 1;
  const topApps = [...apps].sort((a, b) => b.minutes - a.minutes).slice(0, 5);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning ☀️</Text>
            <Text style={styles.date}>
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AW</Text>
          </View>
        </View>

        {/* Data source badge */}
        <View
          style={[
            styles.demoBadge,
            source === 'native' ? styles.liveBadge : styles.demoBadgeFallback,
          ]}
        >
          <Text
            style={[
              styles.demoBadgeText,
              source === 'native' ? styles.liveBadgeText : null,
            ]}
          >
            {source === 'native'
              ? 'Live Data'
              : 'Demo Mode - Sample Data'}
          </Text>
        </View>
        {!loading && source !== 'native' && sourceReason ? (
          <Text style={styles.sourceNote}>{sourceReason}</Text>
        ) : null}

        {/* Dopamine Meter */}
        <View style={styles.meterContainer}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator color="#6C4DFF" size="large" />
              <Text style={styles.loadingText}>Analyzing your usage…</Text>
            </View>
          ) : (
            <DopamineMeter score={score} />
          )}
        </View>

        {/* Stat Cards */}
        {!loading && (
          <>
            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>⏱</Text>
                <Text style={styles.statValue}>{formatMinutes(score.totalMinutes)}</Text>
                <Text style={styles.statLabel}>Screen Time</Text>
              </View>
              <View style={[styles.statCard, styles.statCardMiddle]}>
                <Text style={styles.statIcon}>🔥</Text>
                <Text style={[styles.statValue, styles.statValueRed]}>
                  {formatMinutes(score.drainingMinutes)}
                </Text>
                <Text style={styles.statLabel}>Draining</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>✅</Text>
                <Text style={[styles.statValue, styles.statValueGreen]}>
                  {formatMinutes(score.intentionalMinutes)}
                </Text>
                <Text style={styles.statLabel}>Intentional</Text>
              </View>
            </View>

            {/* Category Breakdown */}
            <CategoryBreakdown score={score} />

            {/* Insight Banner */}
            <InsightBanner score={score} />

            {/* Top Apps */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Top Apps</Text>
              <TouchableOpacity onPress={() => router.push('/(tabs)/apps')}>
                <Text style={styles.seeAll}>See all →</Text>
              </TouchableOpacity>
            </View>

            {topApps.map((app, index) => (
              <AppUsageCard
                key={app.bundleId}
                app={app}
                maxMinutes={maxMinutes}
                index={index}
              />
            ))}
          </>
        )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    marginBottom: 12,
  },
  greeting: {
    color: '#eeeeee',
    fontSize: 22,
    fontWeight: '800',
  },
  date: {
    color: '#888888',
    fontSize: 13,
    marginTop: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#6C4DFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6C4DFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },
  demoBadge: {
    alignSelf: 'center',
    backgroundColor: '#6C4DFF20',
    borderWidth: 1,
    borderColor: '#6C4DFF40',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 5,
    marginBottom: 8,
  },
  demoBadgeFallback: {
    backgroundColor: '#6C4DFF20',
    borderColor: '#6C4DFF40',
  },
  demoBadgeText: {
    color: '#6C4DFF',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  liveBadge: {
    backgroundColor: '#4ade8020',
    borderColor: '#4ade8040',
  },
  liveBadgeText: {
    color: '#4ade80',
  },
  sourceNote: {
    color: '#888888',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  meterContainer: {
    alignItems: 'center',
    marginBottom: 4,
  },
  loadingContainer: {
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    color: '#888888',
    fontSize: 14,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#16161f',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#222230',
    padding: 14,
    alignItems: 'center',
  },
  statCardMiddle: {},
  statIcon: {
    fontSize: 18,
    marginBottom: 6,
  },
  statValue: {
    color: '#eeeeee',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 2,
  },
  statValueRed: {
    color: '#f87171',
  },
  statValueGreen: {
    color: '#4ade80',
  },
  statLabel: {
    color: '#888888',
    fontSize: 11,
    fontWeight: '500',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#eeeeee',
    fontSize: 18,
    fontWeight: '700',
  },
  seeAll: {
    color: '#6C4DFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
