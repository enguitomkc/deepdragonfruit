import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';
import { Surface } from '@/components/ui/Surface';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: 100 + insets.bottom },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Surface level="base" style={styles.header}>
          <Typo variant="headlineMd" color={Colors.onSurface}>
            DeepDragonFruit
          </Typo>
          <Typo variant="bodyMd" color={Colors.onSurfaceVariant} style={{ marginTop: 4 }}>
            AI-powered plant disease detection
          </Typo>
        </Surface>

        <Surface level="high" radius="lg" style={styles.heroBanner}>
          <Typo variant="headlineSm" color={Colors.onSurface}>
            Protect Your Harvest
          </Typo>
          <Typo variant="bodyMd" color={Colors.onSurfaceVariant} style={{ marginTop: Spacing[2] }}>
            Scan your dragon fruit plants for diseases and get instant AI recommendations.
          </Typo>
        </Surface>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  scroll: {
    flex: 1,
  },
  content: {
    gap: Spacing[4],
    padding: Spacing[4],
  },
  header: {
    paddingVertical: Spacing[4],
  },
  heroBanner: {
    padding: Spacing[6],
    minHeight: 160,
    justifyContent: 'flex-end',
  },
});
