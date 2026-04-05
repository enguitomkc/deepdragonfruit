import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, BorderRadius, Shadows } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { DiagnosisCard } from '@/components/results/DiagnosisCard';
import { ConfidenceBadge } from '@/components/results/ConfidenceBadge';
import { SeverityIndicator } from '@/components/results/SeverityIndicator';
import { KeyFindings } from '@/components/results/KeyFindings';
import { useScanStore } from '@/store/useScanStore';
import { getDiseaseInfo } from '@/constants/diseases';
import type { ScanRecord } from '@/types';

function BackArrow() {
  return (
    <View style={arrowStyles.container}>
      <View style={[arrowStyles.arm, arrowStyles.armTop]} />
      <View style={arrowStyles.shaft} />
      <View style={[arrowStyles.arm, arrowStyles.armBottom]} />
    </View>
  );
}

const arrowStyles = StyleSheet.create({
  container: { width: 20, height: 20, justifyContent: 'center' },
  shaft: {
    width: 14,
    height: 2,
    backgroundColor: Colors.onSurface,
    borderRadius: 1,
  },
  arm: {
    position: 'absolute',
    width: 8,
    height: 2,
    backgroundColor: Colors.onSurface,
    borderRadius: 1,
    left: 0,
  },
  armTop: { transform: [{ rotate: '45deg' }], top: 5 },
  armBottom: { transform: [{ rotate: '-45deg' }], bottom: 5 },
});

function ScanImage({ scan }: { scan: ScanRecord }) {
  const imageUri = scan.fullImageUri ?? scan.imageUri;
  return (
    <View style={imageStyles.wrapper}>
      <Image
        source={{ uri: imageUri }}
        style={imageStyles.image}
        resizeMode="cover"
      />
      <View style={imageStyles.overlay}>
        <Typo variant="labelSm" color="rgba(255,255,255,0.8)" style={imageStyles.label}>
          Scanned Image
        </Typo>
      </View>
    </View>
  );
}

const imageStyles = StyleSheet.create({
  wrapper: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    height: 220,
    ...Shadows.ambientSm,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing[4],
    paddingVertical: Spacing[2],
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  label: {
    letterSpacing: 0.5,
  },
});

function NotFound() {
  const router = useRouter();
  return (
    <View style={notFoundStyles.container}>
      <Typo variant="headlineSm" color={Colors.onSurface} style={notFoundStyles.title}>
        Scan not found
      </Typo>
      <Typo variant="bodyMd" color={Colors.onSurfaceVariant} style={notFoundStyles.body}>
        This scan result is no longer available.
      </Typo>
      <Button variant="ghost" onPress={() => router.replace('/(tabs)')} style={notFoundStyles.btn}>
        Go Home
      </Button>
    </View>
  );
}

const notFoundStyles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing[6] },
  title: { marginBottom: Spacing[2], textAlign: 'center' },
  body: { textAlign: 'center', marginBottom: Spacing[6] },
  btn: { minWidth: 140 },
});

export default function ResultsScreen() {
  const { scanId } = useLocalSearchParams<{ scanId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { getScanById, currentScan, isLoaded } = useScanStore();

  const scan: ScanRecord | null =
    (scanId ? getScanById(scanId) : null) ??
    (currentScan?.id === scanId ? currentScan : null);

  const diseaseInfo = scan ? getDiseaseInfo(scan.result.disease) : null;

  // Show loading while store hydrates from AsyncStorage
  if (!isLoaded) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (!scan || !diseaseInfo) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <NotFound />
      </View>
    );
  }

  const handleTalkToAI = () => {
    router.push(`/chat/${scanId}`);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
          accessibilityLabel="Go back"
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <BackArrow />
        </TouchableOpacity>

        <Typo variant="titleLg" color={Colors.onSurface} style={styles.headerTitle}>
          Diagnosis Results
        </Typo>

        {/* Placeholder to balance the title */}
        <View style={styles.backButton} />
      </View>

      {/* Scrollable content */}
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + Spacing[4] }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Disease Status Banner */}
        <DiagnosisCard diseaseInfo={diseaseInfo} />

        {/* Scanned Image */}
        <ScanImage scan={scan} />

        {/* Confidence + Severity row */}
        <View style={styles.statsRow}>
          <ConfidenceBadge confidence={scan.result.confidence} style={styles.statCard} />
          <SeverityIndicator diseaseInfo={diseaseInfo} style={styles.statCard} />
        </View>

        {/* Key Findings */}
        <KeyFindings
          symptoms={diseaseInfo.symptoms}
          description={diseaseInfo.description}
        />

        {/* Talk to AI Expert CTA */}
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onPress={handleTalkToAI}
          style={styles.ctaButton}
        >
          Talk to AI Expert
        </Button>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing[4],
    paddingVertical: Spacing[3],
    backgroundColor: Colors.surface,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
  },
  scrollContent: {
    padding: Spacing[4],
    gap: Spacing[3],
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing[3],
  },
  statCard: {
    flex: 1,
  },
  ctaButton: {
    marginTop: Spacing[2],
  },
});
