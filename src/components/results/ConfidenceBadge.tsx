import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';
import { getConfidenceLevel, getConfidenceLabel } from '@/types';

interface ConfidenceBadgeProps {
  confidence: number;
  style?: object;
}

const confidenceColors: Record<string, { track: string; fill: string; text: string }> = {
  strong: { track: Colors.secondaryContainer, fill: Colors.secondary, text: Colors.secondary },
  moderate: { track: '#fff3cd', fill: '#b8860b', text: '#7b6e00' },
  low: { track: Colors.errorContainer, fill: Colors.error, text: Colors.error },
};

export function ConfidenceBadge({ confidence, style }: ConfidenceBadgeProps) {
  const level = getConfidenceLevel(confidence);
  const label = getConfidenceLabel(level);
  const palette = confidenceColors[level];
  const pct = Math.round(confidence * 100);

  return (
    <View style={[styles.card, style]}>
      <Typo variant="labelMd" color={Colors.onSurfaceVariant} style={styles.sectionLabel}>
        CONFIDENCE
      </Typo>

      <View style={styles.row}>
        {/* Arc-style indicator (simple bar) */}
        <View style={styles.arcWrapper}>
          <View style={[styles.arcTrack, { backgroundColor: palette.track }]}>
            <View
              style={[
                styles.arcFill,
                {
                  width: `${pct}%` as any,
                  backgroundColor: palette.fill,
                },
              ]}
            />
          </View>
        </View>

        <Typo variant="headlineSm" color={palette.fill} style={styles.pctText}>
          {pct}%
        </Typo>
      </View>

      <View style={[styles.levelBadge, { backgroundColor: palette.track }]}>
        <Typo variant="labelSm" style={{ color: palette.text }}>
          {label}
        </Typo>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceContainerHigh,
    borderRadius: BorderRadius.lg,
    padding: Spacing[4],
    gap: Spacing[2],
    ...Shadows.ambientSm,
  },
  sectionLabel: {
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  row: {
    gap: Spacing[2],
  },
  pctText: {
    lineHeight: 32,
  },
  arcWrapper: {
    height: 6,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  arcTrack: {
    flex: 1,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  arcFill: {
    height: '100%',
    borderRadius: BorderRadius.full,
  },
  levelBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing[2],
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
});
