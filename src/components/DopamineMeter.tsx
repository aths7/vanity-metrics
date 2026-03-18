import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { DopamineScore } from '../domain/DopamineCalculator';

interface Props {
  score: DopamineScore;
}

const SIZE = 280;
const CX = SIZE / 2;
const CY = SIZE / 2 + 20;
const R = 110;
const STROKE_WIDTH = 18;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad),
  };
}

function arcPath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
): string {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

// Arc goes from 210° to -30° (240° sweep) — semicircle starting bottom-left → bottom-right
const START_ANGLE = 210;
const END_ANGLE = 330; // mapped as 210+240=450 but we use -30 via 330
const SWEEP = 240;

function scoreToColor(score: number): string {
  if (score < 30) return '#f87171';
  if (score < 55) return '#F59E0B';
  if (score < 75) return '#F59E0B';
  return '#4ade80';
}

function labelColor(label: DopamineScore['label']): string {
  switch (label) {
    case 'Depleted': return '#f87171';
    case 'Low': return '#F59E0B';
    case 'Balanced': return '#F59E0B';
    case 'Thriving': return '#4ade80';
  }
}

export function DopamineMeter({ score }: Props) {
  const bgPath = arcPath(CX, CY, R, START_ANGLE, START_ANGLE + SWEEP);
  const progressPath = arcPath(
    CX,
    CY,
    R,
    START_ANGLE,
    START_ANGLE + (score.score / 100) * SWEEP
  );

  // Tick marks
  const ticks = [0, 25, 50, 75, 100].map(pct => {
    const angle = START_ANGLE + (pct / 100) * SWEEP;
    const inner = polarToCartesian(CX, CY, R - STROKE_WIDTH / 2 - 4, angle);
    const outer = polarToCartesian(CX, CY, R + STROKE_WIDTH / 2 + 4, angle);
    return { inner, outer, pct };
  });

  const accentColor = scoreToColor(score.score);
  const badgeColor = labelColor(score.label);

  return (
    <View style={styles.container}>
      <Svg width={SIZE} height={SIZE - 30}>
        {/* Background track */}
        <Path
          d={bgPath}
          stroke="#222230"
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
          fill="none"
        />

        {/* Animated fill */}
        <Path
          d={progressPath}
          stroke={accentColor}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
          fill="none"
        />

        {/* Tick marks */}
        {ticks.map(tick => (
          <React.Fragment key={tick.pct}>
            <Path
              d={`M ${tick.inner.x} ${tick.inner.y} L ${tick.outer.x} ${tick.outer.y}`}
              stroke="#444455"
              strokeWidth={tick.pct === 0 || tick.pct === 100 ? 2 : 1.5}
              strokeLinecap="round"
            />
          </React.Fragment>
        ))}

        {/* Center glow circle */}
        <Circle cx={CX} cy={CY} r={R - STROKE_WIDTH / 2 - 8} fill="#16161f" />
        <Circle cx={CX} cy={CY} r={6} fill={accentColor} opacity={0.6} />
      </Svg>

      {/* Score text overlay */}
      <View style={styles.scoreOverlay} pointerEvents="none">
        <Text style={[styles.scoreNumber, { color: accentColor }]}>
          {score.score}
        </Text>
        <Text style={styles.scoreLabel}>DOPAMINE SCORE</Text>
        <View style={[styles.badge, { borderColor: badgeColor }]}>
          <Text style={[styles.badgeText, { color: badgeColor }]}>
            {score.label}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  scoreOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    top: 60,
  },
  scoreNumber: {
    fontSize: 64,
    fontWeight: '800',
    letterSpacing: -2,
    lineHeight: 68,
  },
  scoreLabel: {
    fontSize: 11,
    color: '#888888',
    letterSpacing: 2,
    fontWeight: '600',
    marginTop: 4,
  },
  badge: {
    marginTop: 10,
    borderWidth: 1.5,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
