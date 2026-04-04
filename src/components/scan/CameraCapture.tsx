/**
 * CameraCapture — full-screen camera viewfinder with capture & gallery actions.
 * Uses expo-camera v14+ API (CameraView + useCameraPermissions).
 */
import React, { useRef, useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

type CameraType = 'front' | 'back';
import * as ImagePicker from 'expo-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { Colors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';

interface CameraCaptureProps {
  onCapture: (uri: string) => void;
}

export function CameraCapture({ onCapture }: CameraCaptureProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('back');
  const [isTaking, setIsTaking] = useState(false);
  const cameraRef = useRef<CameraView>(null);
  const insets = useSafeAreaInsets();

  const takePicture = useCallback(async () => {
    if (isTaking || !cameraRef.current) return;
    setIsTaking(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.92,
        exif: false,
        skipProcessing: Platform.OS === 'android',
      });
      if (photo?.uri) {
        onCapture(photo.uri);
      }
    } catch {
      // no-op — camera errors are surfaced by expo-camera internally
    } finally {
      setIsTaking(false);
    }
  }, [isTaking, onCapture]);

  const pickFromGallery = useCallback(async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.92,
      allowsEditing: false,
    });
    if (!result.canceled && result.assets[0]?.uri) {
      onCapture(result.assets[0].uri);
    }
  }, [onCapture]);

  const flipCamera = useCallback(() => {
    setFacing((f) => (f === 'back' ? 'front' : 'back'));
  }, []);

  // --- Permission states ---
  if (!permission) {
    return (
      <View style={styles.centeredContainer}>
        <ActivityIndicator color={Colors.primary} size="large" />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={[styles.centeredContainer, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
        <View style={styles.permissionCard}>
          <View style={styles.cameraIconContainer}>
            <CameraIcon />
          </View>
          <Typo variant="headlineSm" color={Colors.onSurface} style={styles.permissionTitle}>
            Camera Access
          </Typo>
          <Typo
            variant="bodyMd"
            color={Colors.onSurfaceVariant}
            style={styles.permissionBody}
          >
            DeepDragonFruit needs camera access to scan dragon fruit plants for diseases.
          </Typo>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onPress={requestPermission}
            style={styles.permissionButton}
          >
            Allow Camera
          </Button>
          <Button
            variant="ghost"
            size="md"
            fullWidth
            onPress={pickFromGallery}
            style={{ marginTop: Spacing[2] }}
          >
            Choose from Gallery Instead
          </Button>
        </View>
      </View>
    );
  }

  // --- Camera active ---
  const dockClearance = Math.max(insets.bottom, Spacing[4]) + 88; // floating dock height + margin

  return (
    <View style={styles.fullscreen}>
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing={facing}
      />

      {/* Top bar — flip button */}
      <View style={[styles.topBar, { paddingTop: insets.top + Spacing[2] }]}>
        <TouchableOpacity
          style={styles.glassBtn}
          onPress={flipCamera}
          activeOpacity={0.75}
          accessibilityLabel="Flip camera"
        >
          <FlipIcon />
        </TouchableOpacity>
      </View>

      {/* Focus frame hint */}
      <View style={styles.focusFrameWrapper} pointerEvents="none">
        <View style={styles.focusFrame}>
          <View style={[styles.corner, styles.cornerTL]} />
          <View style={[styles.corner, styles.cornerTR]} />
          <View style={[styles.corner, styles.cornerBL]} />
          <View style={[styles.corner, styles.cornerBR]} />
        </View>
        <Typo variant="bodySm" style={styles.focusHint}>
          Center the plant in frame
        </Typo>
      </View>

      {/* Bottom controls */}
      <View style={[styles.controls, { paddingBottom: dockClearance }]}>
        <BlurView intensity={40} tint="dark" style={styles.controlsBlur}>
          <View style={styles.controlsRow}>
            {/* Gallery picker */}
            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={pickFromGallery}
              activeOpacity={0.75}
              accessibilityLabel="Pick from gallery"
            >
              <GalleryIcon />
            </TouchableOpacity>

            {/* Shutter */}
            <TouchableOpacity
              style={styles.shutterOuter}
              onPress={takePicture}
              disabled={isTaking}
              activeOpacity={0.85}
              accessibilityLabel="Capture photo"
            >
              {isTaking ? (
                <ActivityIndicator color={Colors.primary} size="small" />
              ) : (
                <View style={styles.shutterInner} />
              )}
            </TouchableOpacity>

            {/* Spacer (keeps shutter centred) */}
            <View style={styles.secondaryBtn} />
          </View>
        </BlurView>
      </View>
    </View>
  );
}

// ─── Inline icon components ───────────────────────────────────────────────────

function CameraIcon() {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', width: 56, height: 56 }}>
      <View
        style={{
          width: 40,
          height: 30,
          borderRadius: 6,
          borderWidth: 3,
          borderColor: Colors.primary,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <View
          style={{
            width: 14,
            height: 14,
            borderRadius: 7,
            borderWidth: 2.5,
            borderColor: Colors.primary,
          }}
        />
      </View>
      <View
        style={{
          width: 12,
          height: 8,
          borderTopLeftRadius: 4,
          borderTopRightRadius: 4,
          backgroundColor: Colors.primary,
          marginTop: -3,
        }}
      />
    </View>
  );
}

function FlipIcon() {
  return (
    <View style={{ width: 22, height: 22, alignItems: 'center', justifyContent: 'center' }}>
      {/* Two arrows forming a circle — simplified */}
      <View
        style={{
          width: 18,
          height: 18,
          borderRadius: 9,
          borderWidth: 2.5,
          borderColor: '#fff',
          borderTopColor: 'transparent',
          transform: [{ rotate: '-45deg' }],
        }}
      />
      <View
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 0,
          height: 0,
          borderLeftWidth: 5,
          borderRightWidth: 0,
          borderBottomWidth: 5,
          borderLeftColor: 'transparent',
          borderRightColor: 'transparent',
          borderBottomColor: '#fff',
          transform: [{ rotate: '45deg' }],
        }}
      />
    </View>
  );
}

function GalleryIcon() {
  return (
    <View style={{ width: 26, height: 26, alignItems: 'center', justifyContent: 'center' }}>
      <View
        style={{
          width: 22,
          height: 19,
          borderRadius: 3,
          borderWidth: 2,
          borderColor: '#fff',
          alignItems: 'center',
          justifyContent: 'flex-end',
          overflow: 'hidden',
          paddingBottom: 1,
        }}
      >
        {/* Mountain hint */}
        <View
          style={{
            width: 0,
            height: 0,
            borderLeftWidth: 6,
            borderRightWidth: 6,
            borderBottomWidth: 7,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderBottomColor: 'rgba(255,255,255,0.6)',
            marginRight: 4,
          }}
        />
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 7,
            backgroundColor: 'rgba(255,255,255,0.25)',
          }}
        />
      </View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  fullscreen: {
    flex: 1,
    backgroundColor: '#000',
  },
  centeredContainer: {
    flex: 1,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing[6],
  },
  permissionCard: {
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    gap: Spacing[3],
  },
  cameraIconContainer: {
    width: 96,
    height: 96,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing[2],
    ...Shadows.ambient,
  },
  permissionTitle: {
    textAlign: 'center',
  },
  permissionBody: {
    textAlign: 'center',
    lineHeight: 22,
  },
  permissionButton: {
    marginTop: Spacing[4],
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing[4],
  },
  glassBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  focusFrameWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing[4],
  },
  focusFrame: {
    width: 240,
    height: 240,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 28,
    height: 28,
  },
  cornerTL: {
    top: 0,
    left: 0,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderColor: 'rgba(255,255,255,0.85)',
    borderTopLeftRadius: 6,
  },
  cornerTR: {
    top: 0,
    right: 0,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderColor: 'rgba(255,255,255,0.85)',
    borderTopRightRadius: 6,
  },
  cornerBL: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderColor: 'rgba(255,255,255,0.85)',
    borderBottomLeftRadius: 6,
  },
  cornerBR: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderColor: 'rgba(255,255,255,0.85)',
    borderBottomRightRadius: 6,
  },
  focusHint: {
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
    marginTop: Spacing[3],
  },
  controls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  controlsBlur: {
    paddingTop: Spacing[5],
    paddingBottom: Spacing[5],
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing[10],
  },
  shutterOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.4)',
    ...Shadows.ambientLg,
  },
  shutterInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
  },
  secondaryBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
