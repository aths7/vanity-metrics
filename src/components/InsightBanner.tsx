import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DopamineScore } from '../domain/DopamineCalculator';

interface Props {
  score: DopamineScore;
}

function getInsight(score: DopamineScore): { message: string; detail: string } {
  if (score.score >= 75) {
    return {
      message: "Great digital balance today!",
      detail: `You spent ${score.intentionalMinutes}m on intentional apps. Your dopamine baseline is protected — keep this up!`,
    };
  }
  if (score.score >= 55) {
    return {
      message: "Moderate balance — room to improve",
      detail: `${score.drainingMinutes}m on draining apps is affecting your score. Try swapping 15 minutes of scrolling for something intentional.`,
    };
  }
  if (score.score >= 30) {
    return {
      message: "Heavy draining usage detected",
      detail: `${score.drainingMinutes}m on dopamine-draining apps today. Consider a 30-min digital detox this evening.`,
    };
  }
  return {
    message: "Your dopamine is depleted",
    detail: `Heavy social media usage (${score.drainingMinutes}m) is flooding your reward system. Time for a reset — put the phone down.`,
  };
}

export function InsightBanner({ score }: Props) {
  const insight = getInsight(score);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Text style={styles.iconText}>💡</Text>
        </View>
        <Text style={styles.title}>{insight.message}</Text>
      </View>
      <Text style={styles.detail}>{insight.detail}</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#6C4DFF20',
    borderWidth: 1,
    borderColor: '#6C4DFF40',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  iconText: {
    fontSize: 18,
  },
  title: {
    color: '#eeeeee',
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
  },
  detail: {
    color: '#888888',
    fontSize: 14,
    lineHeight: 20,
  },
});
