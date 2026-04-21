import React from 'react';
import { View, ScrollView, StyleSheet, Image } from 'react-native';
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
          <View style={styles.headerRow}>
            <Image
              source={require('../../assets/images/ddf_logo.png')}
              style={styles.logo}
              resizeMode='contain'
              accessibilityLabel='DeepDragonFruit logo'
            />
            <View style={styles.headerTitles}>
              <Typo variant='headlineMd' color={Colors.primary}>
                DeepDragonFruit
              </Typo>
            </View>
          </View>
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
  },
  logo: {
    width: 52,
    height: 52,
  },
  headerTitles: {
    flex: 1,
    minWidth: 0,
  },
  headerSubtitle: {
    marginTop: 3,
  },
});
