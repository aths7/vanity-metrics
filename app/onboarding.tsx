import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { onboardingComplete } from '../src/state/onboardingState';
import { ScreenTimeService } from '../src/services/ScreenTimeService';

const PERMISSIONS = [
  {
    icon: '📊',
    color: '#6C4DFF',
    bg: '#6C4DFF20',
    title: 'Screen Time Data',
    desc: 'See which apps you use and for how long',
  },
  {
    icon: '🧠',
    color: '#4ade80',
    bg: '#4ade8020',
    title: 'Usage Analysis',
    desc: 'Classify your apps into categories',
  },
  {
    icon: '🔒',
    color: '#F59E0B',
    bg: '#F59E0B20',
    title: 'Private & Secure',
    desc: 'Data never leaves your device',
  },
];

const DRAINING_EXAMPLES = ['TikTok', 'Instagram', 'Twitter', 'Netflix'];
const INTENTIONAL_EXAMPLES = ['Kindle', 'Duolingo', 'Notion', 'Calm'];
const NEUTRAL_EXAMPLES = ['Maps', 'Messages', 'Slack'];

export default function OnboardingScreen() {
  const [step, setStep] = useState(0);

  function goToStep(s: number) {
    setStep(s);
  }

  async function handleAllow() {
    const result = await ScreenTimeService.requestPermission();

    if (!result.granted && result.reason) {
      Alert.alert('Real Data Not Available Yet', result.reason);
    }

    goToStep(1);
  }

  function handleDemoMode() {
    goToStep(1);
  }

  function handleFinish() {
    onboardingComplete.value = true;
    router.replace('/(tabs)');
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Progress dots */}
      <View style={styles.dotsContainer}>
        {[0, 1].map(i => (
          <View
            key={i}
            style={[
              styles.dot,
              step === i ? styles.dotActive : styles.dotInactive,
            ]}
          />
        ))}
      </View>

      {step === 0 ? (
        <View style={styles.page}>
          <View style={styles.heroIconRing}>
            <View style={styles.heroIconInner}>
              <Text style={styles.heroIconText}>🧬</Text>
            </View>
          </View>

          <Text style={styles.headline}>Allow Screen Time{'\n'}Access</Text>
          <Text style={styles.subtext}>
            Dopamine Meter analyzes your app usage to help you understand its
            effect on your brain chemistry.
          </Text>

          <View style={styles.permissionsCard}>
            {PERMISSIONS.map((perm, idx) => (
              <View key={idx} style={styles.permRow}>
                <View style={[styles.permIcon, { backgroundColor: perm.bg }]}>
                  <Text style={styles.permIconText}>{perm.icon}</Text>
                </View>
                <View style={styles.permText}>
                  <Text style={styles.permTitle}>{perm.title}</Text>
                  <Text style={styles.permDesc}>{perm.desc}</Text>
                </View>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.primaryBtn} onPress={handleAllow}>
            <Text style={styles.primaryBtnText}>Allow Access</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={handleDemoMode}>
            <Text style={styles.secondaryBtnText}>Use Demo Mode Instead</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.pageContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brainCard}>
            <Text style={styles.brainEmoji}>🧠</Text>
          </View>

          <Text style={styles.headline}>How the Score{'\n'}Works</Text>
          <Text style={styles.subtext}>
            We classify your apps into three categories based on their effect on
            your dopamine system.
          </Text>

          <View style={styles.classCard}>
            <Text style={styles.classTitle}>Draining</Text>
            <Text style={styles.classDesc}>
              Infinite scroll, passive consumption — floods dopamine fast
            </Text>
            <View style={styles.pillRow}>
              {DRAINING_EXAMPLES.map(app => (
                <View key={app} style={[styles.pill, styles.pillDraining]}>
                  <Text style={styles.pillTextDraining}>{app}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.classCard}>
            <Text style={styles.classTitle}>Intentional</Text>
            <Text style={styles.classDesc}>
              Learning, focus, mindfulness — healthy dopamine triggers
            </Text>
            <View style={styles.pillRow}>
              {INTENTIONAL_EXAMPLES.map(app => (
                <View key={app} style={[styles.pill, styles.pillIntentional]}>
                  <Text style={styles.pillTextIntentional}>{app}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.classCard}>
            <Text style={styles.classTitle}>Neutral</Text>
            <Text style={styles.classDesc}>
              Utility tools — minimal dopamine impact
            </Text>
            <View style={styles.pillRow}>
              {NEUTRAL_EXAMPLES.map(app => (
                <View key={app} style={[styles.pill, styles.pillNeutral]}>
                  <Text style={styles.pillTextNeutral}>{app}</Text>
                </View>
              ))}
            </View>
          </View>

          <TouchableOpacity style={styles.primaryBtn} onPress={handleFinish}>
            <Text style={styles.primaryBtnText}>Get Started →</Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#0D0D14',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 8,
    gap: 6,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    width: 24,
    backgroundColor: '#6C4DFF',
  },
  dotInactive: {
    width: 6,
    backgroundColor: '#222230',
  },
  scroll: {
    flex: 1,
  },
  page: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
  },
  pageContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
  },
  heroIconRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#6C4DFF60',
    backgroundColor: '#6C4DFF15',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 28,
    shadowColor: '#6C4DFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  heroIconInner: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#6C4DFF30',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroIconText: {
    fontSize: 32,
  },
  headline: {
    color: '#eeeeee',
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: 12,
  },
  subtext: {
    color: '#888888',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 28,
    paddingHorizontal: 8,
  },
  permissionsCard: {
    backgroundColor: '#16161f',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#222230',
    padding: 16,
    marginBottom: 28,
    gap: 16,
  },
  permRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  permIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  permIconText: {
    fontSize: 22,
  },
  permText: {
    flex: 1,
  },
  permTitle: {
    color: '#eeeeee',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  permDesc: {
    color: '#888888',
    fontSize: 13,
  },
  primaryBtn: {
    backgroundColor: '#6C4DFF',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#6C4DFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  primaryBtnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  secondaryBtn: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: '#888888',
    fontSize: 14,
    fontWeight: '500',
  },
  brainCard: {
    width: 96,
    height: 96,
    borderRadius: 24,
    backgroundColor: '#16161f',
    borderWidth: 1,
    borderColor: '#222230',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 28,
  },
  brainEmoji: {
    fontSize: 44,
  },
  classCard: {
    backgroundColor: '#16161f',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#222230',
    padding: 14,
    marginBottom: 12,
  },
  classTitle: {
    color: '#eeeeee',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  classDesc: {
    color: '#888888',
    fontSize: 13,
    marginBottom: 10,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
  },
  pillDraining: {
    borderColor: '#f87171',
    backgroundColor: '#f8717115',
  },
  pillTextDraining: {
    color: '#f87171',
    fontSize: 12,
    fontWeight: '600',
  },
  pillIntentional: {
    borderColor: '#4ade80',
    backgroundColor: '#4ade8015',
  },
  pillTextIntentional: {
    color: '#4ade80',
    fontSize: 12,
    fontWeight: '600',
  },
  pillNeutral: {
    borderColor: '#555555',
    backgroundColor: '#55555520',
  },
  pillTextNeutral: {
    color: '#888888',
    fontSize: 12,
    fontWeight: '600',
  },
});
