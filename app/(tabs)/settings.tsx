import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

interface SettingRowProps {
  icon: string;
  iconBg: string;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  onPress?: () => void;
}

function SettingRow({
  icon,
  iconBg,
  title,
  subtitle,
  right,
  onPress,
}: SettingRowProps) {
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={[styles.rowIcon, { backgroundColor: iconBg }]}>
        <Text style={styles.rowIconText}>{icon}</Text>
      </View>
      <View style={styles.rowContent}>
        <Text style={styles.rowTitle}>{title}</Text>
        {subtitle && <Text style={styles.rowSubtitle}>{subtitle}</Text>}
      </View>
      {right ?? (onPress && <Text style={styles.chevron}>›</Text>)}
    </TouchableOpacity>
  );
}

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [dailyReport, setDailyReport] = useState(false);
  const [haptics, setHaptics] = useState(true);

  function handleResetOnboarding() {
    Alert.alert(
      'Reset Onboarding',
      'This will take you back to the setup screens.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => router.replace('/onboarding'),
        },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>

        {/* Profile card */}
        <View style={styles.profileCard}>
          <View style={styles.profileAvatar}>
            <Text style={styles.profileAvatarText}>AW</Text>
          </View>
          <View>
            <Text style={styles.profileName}>Atharva Wankhede</Text>
            <Text style={styles.profileSub}>Demo Mode Active</Text>
          </View>
          <View style={styles.profileBadge}>
            <Text style={styles.profileBadgeText}>✦ Demo</Text>
          </View>
        </View>

        {/* Notifications section */}
        <Text style={styles.sectionLabel}>NOTIFICATIONS</Text>
        <View style={styles.card}>
          <SettingRow
            icon="🔔"
            iconBg="#6C4DFF20"
            title="Daily Insights"
            subtitle="Evening summary of your score"
            right={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#222230', true: '#6C4DFF' }}
                thumbColor="#ffffff"
              />
            }
          />
          <View style={styles.divider} />
          <SettingRow
            icon="📊"
            iconBg="#F59E0B20"
            title="Daily Report"
            subtitle="Detailed 9 AM report"
            right={
              <Switch
                value={dailyReport}
                onValueChange={setDailyReport}
                trackColor={{ false: '#222230', true: '#6C4DFF' }}
                thumbColor="#ffffff"
              />
            }
          />
        </View>

        {/* Preferences section */}
        <Text style={styles.sectionLabel}>PREFERENCES</Text>
        <View style={styles.card}>
          <SettingRow
            icon="📳"
            iconBg="#4ade8020"
            title="Haptic Feedback"
            subtitle="Vibrate on interactions"
            right={
              <Switch
                value={haptics}
                onValueChange={setHaptics}
                trackColor={{ false: '#222230', true: '#6C4DFF' }}
                thumbColor="#ffffff"
              />
            }
          />
          <View style={styles.divider} />
          <SettingRow
            icon="🎨"
            iconBg="#6C4DFF20"
            title="App Theme"
            subtitle="Dark (default)"
            onPress={() => Alert.alert('Theme', 'Dark mode only for now.')}
          />
          <View style={styles.divider} />
          <SettingRow
            icon="🏷️"
            iconBg="#F59E0B20"
            title="Manage App Categories"
            subtitle="Override default classifications"
            onPress={() =>
              Alert.alert('Categories', 'Custom classification coming soon!')
            }
          />
        </View>

        {/* Data section */}
        <Text style={styles.sectionLabel}>DATA & PRIVACY</Text>
        <View style={styles.card}>
          <SettingRow
            icon="📤"
            iconBg="#4ade8020"
            title="Export Data"
            subtitle="Download your usage history"
            onPress={() => Alert.alert('Export', 'Export feature coming soon!')}
          />
          <View style={styles.divider} />
          <SettingRow
            icon="🗑️"
            iconBg="#f8717120"
            title="Clear All Data"
            subtitle="Permanently delete history"
            onPress={() =>
              Alert.alert(
                'Clear Data',
                'This cannot be undone.',
                [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Clear', style: 'destructive', onPress: () => {} },
                ]
              )
            }
          />
        </View>

        {/* App section */}
        <Text style={styles.sectionLabel}>APP</Text>
        <View style={styles.card}>
          <SettingRow
            icon="🔄"
            iconBg="#6C4DFF20"
            title="Reset Onboarding"
            subtitle="Go back to setup"
            onPress={handleResetOnboarding}
          />
          <View style={styles.divider} />
          <SettingRow
            icon="⭐"
            iconBg="#F59E0B20"
            title="Rate the App"
            onPress={() => Alert.alert('Rate', 'Thanks for the support!')}
          />
          <View style={styles.divider} />
          <SettingRow
            icon="ℹ️"
            iconBg="#88888820"
            title="About"
            subtitle="Version 1.0.0"
            onPress={() =>
              Alert.alert(
                'Dopamine Meter',
                'Version 1.0.0\n\nBuilt with React Native + Expo\n\n© 2026 Atharva Wankhede'
              )
            }
          />
        </View>

        <Text style={styles.footer}>
          Dopamine Meter v1.0.0 · Built with ❤️ using Expo
        </Text>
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
    paddingBottom: 40,
  },
  header: {
    paddingTop: 20,
    marginBottom: 20,
  },
  title: {
    color: '#eeeeee',
    fontSize: 26,
    fontWeight: '800',
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#16161f',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#222230',
    padding: 16,
    marginBottom: 24,
    gap: 14,
  },
  profileAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#6C4DFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatarText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
  profileName: {
    color: '#eeeeee',
    fontSize: 16,
    fontWeight: '700',
  },
  profileSub: {
    color: '#888888',
    fontSize: 13,
    marginTop: 2,
  },
  profileBadge: {
    marginLeft: 'auto',
    backgroundColor: '#6C4DFF20',
    borderWidth: 1,
    borderColor: '#6C4DFF40',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  profileBadgeText: {
    color: '#6C4DFF',
    fontSize: 11,
    fontWeight: '700',
  },
  sectionLabel: {
    color: '#555555',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    backgroundColor: '#16161f',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#222230',
    marginBottom: 24,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  rowIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowIconText: {
    fontSize: 20,
  },
  rowContent: {
    flex: 1,
  },
  rowTitle: {
    color: '#eeeeee',
    fontSize: 15,
    fontWeight: '600',
  },
  rowSubtitle: {
    color: '#888888',
    fontSize: 12,
    marginTop: 2,
  },
  chevron: {
    color: '#555555',
    fontSize: 22,
    fontWeight: '300',
  },
  divider: {
    height: 1,
    backgroundColor: '#222230',
    marginLeft: 66,
  },
  footer: {
    color: '#555555',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
  },
});
