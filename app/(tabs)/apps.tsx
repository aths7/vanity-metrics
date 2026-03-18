import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppData } from '../../src/context/AppDataContext';
import { AppUsageCard } from '../../src/components/AppUsageCard';
import { AppCategory } from '../../src/domain/DopamineCalculator';

type FilterType = 'all' | AppCategory;

const FILTERS: { key: FilterType; label: string; color: string }[] = [
  { key: 'all', label: 'All', color: '#6C4DFF' },
  { key: 'draining', label: 'Draining', color: '#f87171' },
  { key: 'intentional', label: 'Intentional', color: '#4ade80' },
  { key: 'neutral', label: 'Neutral', color: '#888888' },
];

export default function AppsScreen() {
  const { apps, loading } = useAppData();
  const [filter, setFilter] = useState<FilterType>('all');

  const sorted = [...apps].sort((a, b) => b.minutes - a.minutes);
  const filtered =
    filter === 'all' ? sorted : sorted.filter(a => a.category === filter);

  const maxMinutes = apps.length > 0 ? Math.max(...apps.map(a => a.minutes)) : 1;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>App Usage</Text>
          <Text style={styles.subtitle}>
            {apps.length} apps tracked today
          </Text>
        </View>

        {/* Filter chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
          contentContainerStyle={styles.filterContent}
        >
          {FILTERS.map(f => (
            <TouchableOpacity
              key={f.key}
              style={[
                styles.chip,
                filter === f.key
                  ? { backgroundColor: f.color + '25', borderColor: f.color }
                  : styles.chipInactive,
              ]}
              onPress={() => setFilter(f.key)}
            >
              <Text
                style={[
                  styles.chipText,
                  { color: filter === f.key ? f.color : '#888888' },
                ]}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* App count info */}
        <Text style={styles.countText}>
          {filtered.length} app{filtered.length !== 1 ? 's' : ''}
          {filter !== 'all' ? ` · ${filter}` : ''}
        </Text>

        {/* App list */}
        {loading ? (
          <View style={styles.loadingPlaceholder}>
            {[1, 2, 3, 4, 5].map(i => (
              <View key={i} style={styles.skeletonCard} />
            ))}
          </View>
        ) : (
          filtered.map((app, index) => (
            <AppUsageCard
              key={app.bundleId}
              app={app}
              maxMinutes={maxMinutes}
              index={index}
            />
          ))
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
    paddingTop: 20,
    marginBottom: 16,
  },
  title: {
    color: '#eeeeee',
    fontSize: 26,
    fontWeight: '800',
  },
  subtitle: {
    color: '#888888',
    fontSize: 13,
    marginTop: 4,
  },
  filterRow: {
    marginBottom: 12,
  },
  filterContent: {
    gap: 8,
    paddingRight: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipInactive: {
    backgroundColor: '#16161f',
    borderColor: '#222230',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  countText: {
    color: '#555555',
    fontSize: 12,
    marginBottom: 12,
  },
  loadingPlaceholder: {
    gap: 10,
  },
  skeletonCard: {
    height: 88,
    backgroundColor: '#16161f',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#222230',
    opacity: 0.5,
  },
});
