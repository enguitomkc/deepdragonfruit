import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';
import { HeroBanner } from '@/components/home/HeroBanner';
import { RecentScans } from '@/components/home/RecentScans';
import { LearnPreview } from '@/components/home/LearnPreview';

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
        <View style={styles.header}>
          <Typo variant="headlineMd" color={Colors.onSurface}>
            DeepDragonFruit
          </Typo>
          <Typo variant="bodyMd" color={Colors.onSurfaceVariant} style={styles.headerSubtitle}>
            AI-powered plant disease detection
          </Typo>
        </View>

        <HeroBanner />
        <RecentScans />
        <LearnPreview />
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
    gap: Spacing[6],
    padding: Spacing[4],
  },
  header: {
    paddingVertical: Spacing[2],
  },
  headerSubtitle: {
    marginTop: 3,
  },
});
