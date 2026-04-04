/**
 * ImagePreview — confirms the captured/picked image before running inference.
 */
import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';

interface ImagePreviewProps {
  uri: string;
  onConfirm: () => void;
  onRetake: () => void;
}

export function ImagePreview({ uri, onConfirm, onRetake }: ImagePreviewProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <Image source={{ uri }} style={StyleSheet.absoluteFill} resizeMode="cover" />

      {/* Dark gradient at bottom for controls legibility */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.72)']}
        style={styles.gradient}
        pointerEvents="none"
      />

      {/* Top navigation */}
      <View style={[styles.topBar, { paddingTop: insets.top + Spacing[2] }]}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={onRetake}
          activeOpacity={0.75}
          accessibilityLabel="Retake photo"
        >
          <BackChevron />
        </TouchableOpacity>
        <Typo variant="titleMd" style={styles.topTitle}>
          Preview
        </Typo>
        <View style={{ width: 44 }} />
      </View>

      {/* Bottom actions */}
      <View
        style={[
          styles.bottomActions,
          { paddingBottom: Math.max(insets.bottom, Spacing[4]) + Spacing[6] },
        ]}
      >
        <Typo variant="bodyMd" style={styles.previewLabel}>
          Does this look good?
        </Typo>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.retakeBtn}
            onPress={onRetake}
            activeOpacity={0.75}
            accessibilityLabel="Retake"
          >
            <Typo variant="labelLg" style={styles.retakeBtnText}>
              Retake
            </Typo>
          </TouchableOpacity>

          <Button
            variant="primary"
            size="lg"
            onPress={onConfirm}
            style={styles.scanBtn}
          >
            Scan This Plant
          </Button>
        </View>
      </View>
    </View>
  );
}

function BackChevron() {
  return (
    <View style={{ width: 10, height: 16, justifyContent: 'center' }}>
      <View
        style={{
          width: 10,
          height: 10,
          borderLeftWidth: 2.5,
          borderBottomWidth: 2.5,
          borderColor: '#fff',
          transform: [{ rotate: '45deg' }],
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 320,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing[4],
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTitle: {
    color: '#fff',
  },
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing[6],
    gap: Spacing[4],
  },
  previewLabel: {
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: Spacing[3],
    alignItems: 'center',
  },
  retakeBtn: {
    height: 64,
    paddingHorizontal: Spacing[5],
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  retakeBtnText: {
    color: '#fff',
  },
  scanBtn: {
    flex: 1,
    ...Shadows.ambientLg,
  },
});
