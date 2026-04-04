import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Colors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';

export function HeroBanner() {
  const router = useRouter();

  return (
    <TouchableOpacity
      activeOpacity={0.95}
      onPress={() => router.push('/(tabs)/scan')}
      style={[styles.wrapper, Shadows.ambientLg]}
    >
      <LinearGradient
        colors={['#5c0029', Colors.primary, Colors.primaryContainer]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {/* Decorative ambient circles */}
        <View style={styles.circleXL} />
        <View style={styles.circleLg} />
        <View style={styles.circleSm} />

        <View style={styles.content}>
          <View style={styles.pill}>
            <Typo variant="labelSm" style={styles.pillText}>
              AI-Powered Detection
            </Typo>
          </View>

          <Typo variant="headlineMd" style={styles.headline}>
            Protect Your{'\n'}Harvest
          </Typo>

          <Typo variant="bodyMd" style={styles.subtitle}>
            Identify dragon fruit diseases instantly with on-device AI.
          </Typo>

          <View style={styles.cta}>
            <Typo variant="labelLg" style={styles.ctaText}>
              Scan Plant
            </Typo>
            <View style={styles.ctaArrow}>
              <View style={styles.arrowLine} />
              <View style={styles.arrowHead} />
            </View>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
  },
  gradient: {
    minHeight: 228,
    padding: Spacing[6],
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  circleXL: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(255,255,255,0.05)',
    top: -90,
    right: -70,
  },
  circleLg: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.06)',
    top: 30,
    right: 90,
  },
  circleSm: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.08)',
    bottom: 64,
    right: 24,
  },
  content: {
    gap: Spacing[2],
  },
  pill: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing[3],
    paddingVertical: Spacing[1],
    alignSelf: 'flex-start',
    marginBottom: Spacing[1],
  },
  pillText: {
    color: Colors.onPrimaryContainer,
    letterSpacing: 0.5,
  },
  headline: {
    color: Colors.onPrimary,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.72)',
    marginTop: Spacing[1],
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.onPrimary,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing[5],
    height: 56,
    alignSelf: 'flex-start',
    gap: Spacing[2],
    marginTop: Spacing[4],
  },
  ctaText: {
    color: Colors.primary,
  },
  ctaArrow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowLine: {
    width: 14,
    height: 2,
    backgroundColor: Colors.primary,
    borderRadius: 1,
  },
  arrowHead: {
    width: 7,
    height: 7,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: Colors.primary,
    transform: [{ rotate: '45deg' }],
    marginLeft: -4,
  },
});
