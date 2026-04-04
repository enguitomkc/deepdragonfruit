/**
 * ScanLoadingOverlay — full-screen overlay shown during ML inference.
 */
import React, { useEffect, useRef } from 'react';
import { View, Image, StyleSheet, Animated } from 'react-native';
import { BlurView } from 'expo-blur';
import { Colors, BorderRadius, Spacing } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';

interface ScanLoadingOverlayProps {
  imageUri: string;
}

export function ScanLoadingOverlay({ imageUri }: ScanLoadingOverlayProps) {
  const pulse = useRef(new Animated.Value(0.6)).current;
  const scan = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.6, duration: 800, useNativeDriver: true }),
      ])
    ).start();

    Animated.loop(
      Animated.timing(scan, { toValue: 1, duration: 1800, useNativeDriver: true })
    ).start();
  }, [pulse, scan]);

  const scanTranslate = scan.interpolate({
    inputRange: [0, 1],
    outputRange: [-200, 200],
  });

  return (
    <View style={styles.container}>
      <Image source={{ uri: imageUri }} style={StyleSheet.absoluteFill} resizeMode="cover" />
      <BlurView intensity={32} tint="dark" style={StyleSheet.absoluteFill} />

      <View style={styles.content}>
        {/* Animated scan line container */}
        <View style={styles.scanBox}>
          {/* Corner marks */}
          <View style={[styles.corner, styles.cornerTL]} />
          <View style={[styles.corner, styles.cornerTR]} />
          <View style={[styles.corner, styles.cornerBL]} />
          <View style={[styles.corner, styles.cornerBR]} />

          {/* Scan line */}
          <Animated.View
            style={[
              styles.scanLine,
              { transform: [{ translateY: scanTranslate }] },
            ]}
          />
        </View>

        {/* Status text */}
        <View style={styles.statusArea}>
          <Animated.View style={[styles.dotRow, { opacity: pulse }]}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={[styles.dot, styles.dotActive, { opacity: 0.7 }]} />
            <View style={[styles.dot, styles.dotActive, { opacity: 0.4 }]} />
          </Animated.View>

          <Typo variant="titleMd" style={styles.statusText}>
            Analyzing plant...
          </Typo>
          <Typo variant="bodySm" style={styles.subText}>
            Running on-device AI model
          </Typo>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing[8],
  },
  scanBox: {
    width: 220,
    height: 220,
    position: 'relative',
    overflow: 'hidden',
  },
  corner: {
    position: 'absolute',
    width: 32,
    height: 32,
  },
  cornerTL: {
    top: 0,
    left: 0,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderColor: Colors.primaryContainer,
    borderTopLeftRadius: 6,
  },
  cornerTR: {
    top: 0,
    right: 0,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderColor: Colors.primaryContainer,
    borderTopRightRadius: 6,
  },
  cornerBL: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderColor: Colors.primaryContainer,
    borderBottomLeftRadius: 6,
  },
  cornerBR: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderColor: Colors.primaryContainer,
    borderBottomRightRadius: 6,
  },
  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: Colors.primaryContainer,
    shadowColor: Colors.primaryContainer,
    shadowOpacity: 0.9,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
    top: '50%',
  },
  statusArea: {
    alignItems: 'center',
    gap: Spacing[2],
  },
  dotRow: {
    flexDirection: 'row',
    gap: Spacing[2],
    marginBottom: Spacing[1],
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    backgroundColor: Colors.primaryContainer,
  },
  statusText: {
    color: '#fff',
    textAlign: 'center',
  },
  subText: {
    color: 'rgba(255,255,255,0.55)',
    textAlign: 'center',
  },
});
