import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { CameraCapture } from '@/components/scan/CameraCapture';
import { ImagePreview } from '@/components/scan/ImagePreview';
import { ScanLoadingOverlay } from '@/components/scan/ScanLoadingOverlay';
import { useClassification } from '@/hooks/useClassification';

type Phase = 'camera' | 'preview' | 'processing';

export default function ScanScreen() {
  const router = useRouter();
  const { classify } = useClassification();

  const [phase, setPhase] = useState<Phase>('camera');
  const [capturedUri, setCapturedUri] = useState<string | null>(null);

  const handleCapture = useCallback((uri: string) => {
    setCapturedUri(uri);
    setPhase('preview');
  }, []);

  const handleRetake = useCallback(() => {
    setCapturedUri(null);
    setPhase('camera');
  }, []);

  const handleBack = useCallback(() => {
    router.navigate('/(tabs)');
  }, [router]);

  const handleConfirm = useCallback(async () => {
    if (!capturedUri) return;
    setPhase('processing');

    const scan = await classify(capturedUri);

    if (scan) {
      router.push(`/results/${scan.id}`);
      // Reset to camera after navigation so screen is fresh on return
      setTimeout(() => {
        setCapturedUri(null);
        setPhase('camera');
      }, 500);
    } else {
      setPhase('preview');
      Alert.alert(
        'Scan Failed',
        'Could not analyse the image. Please try again with a clearer photo.',
        [{ text: 'OK' }],
      );
    }
  }, [capturedUri, classify, router]);

  if (phase === 'camera') {
    return (
      <View style={styles.container}>
        <CameraCapture onCapture={handleCapture} onBack={handleBack} />
      </View>
    );
  }

  if (phase === 'preview' && capturedUri) {
    return (
      <View style={styles.container}>
        <ImagePreview
          uri={capturedUri}
          onConfirm={handleConfirm}
          onRetake={handleRetake}
        />
      </View>
    );
  }

  if (phase === 'processing' && capturedUri) {
    return (
      <View style={styles.container}>
        <ScanLoadingOverlay imageUri={capturedUri} />
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
});
