import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';
import type { DiseaseInfo } from '@/constants/diseases';

interface SeverityIndicatorProps {
  diseaseInfo: DiseaseInfo;
  style?: object;
}

const severityConfig = {
  none: {
    label: 'Clear',
    icon: '✓',
    bg: Colors.secondaryContainer,
    text: Colors.secondary,
    barColor: Colors.secondary,
    barWidth: 0,
  },
  mild: {
    label: 'Mild',
    icon: '◔',
    bg: '#fff3cd',
    text: '#7b6e00',
    barColor: '#c8a000',
    barWidth: 33,
  },
  moderate: {
    label: 'Moderate',
    icon: '◑',
    bg: '#ffe0b2',
    text: '#bf5000',
    barColor: '#e07400',
    barWidth: 60,
  },
  severe: {
    label: 'Severe',
    icon: '●',
    bg: Colors.errorContainer,
    text: Colors.error,
    barColor: Colors.error,
    barWidth: 90,
  },
} as const;

export function SeverityIndicator({ diseaseInfo, style }: SeverityIndicatorProps) {
  const { severity, severityLabel } = diseaseInfo;
  const config = severityConfig[severity] ?? severityConfig.mild;

  return (
    <View style={[styles.card, style]}>
      <Typo variant="labelMd" color={Colors.onSurfaceVariant} style={styles.sectionLabel}>
        SEVERITY
      </Typo>

      <View style={[styles.iconRow]}>
        <View style={[styles.iconCircle, { backgroundColor: config.bg }]}>
          <Typo variant="labelLg" style={{ color: config.text }}>
            {config.icon}
          </Typo>
        </View>
        <Typo variant="headlineSm" color={config.text} style={styles.levelText}>
          {config.label}
        </Typo>
      </View>

      {/* Severity bar */}
      <View style={[styles.barTrack, { backgroundColor: config.bg }]}>
        <View
          style={[
            styles.barFill,
            {
              width: `${config.barWidth}%` as any,
              backgroundColor: config.barColor,
            },
          ]}
        />
      </View>

      <Typo variant="bodySm" color={Colors.onSurfaceVariant} numberOfLines={2}>
        {severityLabel}
      </Typo>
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
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[2],
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelText: {
    lineHeight: 32,
  },
  barTrack: {
    height: 6,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: BorderRadius.full,
  },
});
