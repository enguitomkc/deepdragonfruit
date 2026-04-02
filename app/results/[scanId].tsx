import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';

export default function ResultsScreen() {
  const { scanId } = useLocalSearchParams<{ scanId: string }>();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Typo variant="headlineMd" color={Colors.onSurface} style={styles.title}>
        Diagnosis Results
      </Typo>
      <Typo variant="bodyMd" color={Colors.onSurfaceVariant}>
        Scan ID: {scanId}
      </Typo>
      <Typo variant="bodySm" color={Colors.onSurfaceVariant} style={{ marginTop: Spacing[2] }}>
        Full results UI coming in Phase 4
      </Typo>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing[4],
  },
  title: {
    marginBottom: Spacing[2],
  },
});
