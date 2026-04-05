import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';
import type { DiseaseInfo } from '@/constants/diseases';

interface DiagnosisCardProps {
  diseaseInfo: DiseaseInfo;
}

const HEALTHY_GRADIENT: [string, string] = ['#2d5028', '#3b6934'];
const DISEASED_GRADIENT: [string, string] = ['#5a0028', '#7b003a'];

function StatusIcon({ isHealthy }: { isHealthy: boolean }) {
  return (
    <View style={[styles.iconCircle, { borderColor: 'rgba(255,255,255,0.3)' }]}>
      <Typo variant="displaySm" style={styles.iconEmoji}>
        {isHealthy ? '🌿' : '🔬'}
      </Typo>
    </View>
  );
}

export function DiagnosisCard({ diseaseInfo }: DiagnosisCardProps) {
  const { isHealthy, displayName, severityLabel } = diseaseInfo;
  const gradientColors = isHealthy ? HEALTHY_GRADIENT : DISEASED_GRADIENT;

  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {/* Decorative circles */}
        <View style={[styles.decorCircle, styles.decorCircle1]} />
        <View style={[styles.decorCircle, styles.decorCircle2]} />

        <View style={styles.content}>
          <StatusIcon isHealthy={isHealthy} />

          <View style={styles.textBlock}>
            <View style={styles.statusPill}>
              <View style={[styles.statusDot, { backgroundColor: isHealthy ? '#a8f09a' : '#ffb3c1' }]} />
              <Typo variant="labelLg" style={styles.statusLabel}>
                {isHealthy ? 'Healthy Plant' : 'Disease Detected'}
              </Typo>
            </View>

            <Typo variant="headlineLg" style={styles.diseaseName} numberOfLines={2}>
              {displayName}
            </Typo>

            <Typo variant="bodySm" style={styles.severityText}>
              {severityLabel}
            </Typo>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.ambientLg,
  },
  gradient: {
    padding: Spacing[5],
    minHeight: 160,
    justifyContent: 'flex-end',
    position: 'relative',
  },
  decorCircle: {
    position: 'absolute',
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  decorCircle1: {
    width: 180,
    height: 180,
    top: -60,
    right: -40,
  },
  decorCircle2: {
    width: 100,
    height: 100,
    top: -20,
    right: 80,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing[4],
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: BorderRadius.lg,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  iconEmoji: {
    fontSize: 36,
    lineHeight: 40,
  },
  textBlock: {
    flex: 1,
    gap: Spacing[1],
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[1],
    marginBottom: 2,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: BorderRadius.full,
  },
  statusLabel: {
    color: 'rgba(255,255,255,0.75)',
    letterSpacing: 0.5,
  },
  diseaseName: {
    color: '#ffffff',
    lineHeight: 38,
  },
  severityText: {
    color: 'rgba(255,255,255,0.65)',
    marginTop: 2,
  },
});
