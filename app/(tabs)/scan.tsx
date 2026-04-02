import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';

export default function ScanScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Typo variant="headlineMd" color={Colors.onSurface} style={styles.title}>
        Scan Plant
      </Typo>
      <Typo variant="bodyMd" color={Colors.onSurfaceVariant}>
        Camera integration coming in Phase 3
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
