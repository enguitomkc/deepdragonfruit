import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LEARN_ARTICLES, LEARN_CATEGORIES } from '@/constants/learn-content';
import { Colors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';
import { Badge } from '@/components/ui/Badge';

const CARD_WIDTH = 216;

const ACCENT_BY_IMAGE_KEY: Record<string, string> = {
  anthracnose: '#7b003a',
  prevention: '#3b6934',
  stem_canker: '#9e1b51',
  growing: '#2d7a38',
  harvest: '#c23060',
};

interface ArticleCardProps {
  article: (typeof LEARN_ARTICLES)[number];
  onPress: () => void;
}

function ArticleCard({ article, onPress }: ArticleCardProps) {
  const category = LEARN_CATEGORIES[article.category];
  const accent = ACCENT_BY_IMAGE_KEY[article.imageKey] ?? Colors.primary;

  return (
    <TouchableOpacity
      activeOpacity={0.82}
      onPress={onPress}
      style={[styles.card, Shadows.ambientSm]}
    >
      {/* Colored header strip */}
      <View style={[styles.cardStrip, { backgroundColor: accent }]}>
        <View style={styles.stripCircleLg} />
        <View style={styles.stripCircleSm} />

        {/* Reading time pill */}
        <View style={styles.readTimePill}>
          <Typo variant="labelSm" style={styles.readTimeText}>
            {article.readingTime} min
          </Typo>
        </View>
      </View>

      {/* Body */}
      <View style={styles.cardBody}>
        <Badge
          label={category.label}
          variant="custom"
          bgColor={`${accent}1a`}
          color={accent}
          size="sm"
          style={styles.badge}
        />
        <Typo
          variant="titleSm"
          color={Colors.onSurface}
          numberOfLines={2}
          style={styles.cardTitle}
        >
          {article.title}
        </Typo>
        <Typo
          variant="bodySm"
          color={Colors.onSurfaceVariant}
          numberOfLines={2}
          style={styles.cardSubtitle}
        >
          {article.subtitle}
        </Typo>
      </View>
    </TouchableOpacity>
  );
}

export function LearnPreview() {
  const router = useRouter();
  const previews = LEARN_ARTICLES.slice(0, 4);

  return (
    <View>
      <View style={styles.sectionHeader}>
        <Typo variant="titleLg" color={Colors.onSurface}>
          Learn & Grow
        </Typo>
        <TouchableOpacity
          onPress={() => router.push('/(tabs)/learn')}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Typo variant="labelMd" style={styles.seeAll}>
            See all
          </Typo>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + Spacing[3]}
        snapToAlignment="start"
      >
        {previews.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            onPress={() => router.push(`/learn/${article.id}`)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing[3],
  },
  seeAll: {
    color: Colors.primary,
  },
  scrollContent: {
    gap: Spacing[3],
    paddingRight: Spacing[2],
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: Colors.surfaceContainerHigh,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  cardStrip: {
    height: 84,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'flex-end',
    padding: Spacing[3],
  },
  stripCircleLg: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(255,255,255,0.1)',
    top: -32,
    right: -24,
  },
  stripCircleSm: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.07)',
    bottom: -18,
    right: 50,
  },
  readTimePill: {
    backgroundColor: 'rgba(0,0,0,0.22)',
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing[2],
    paddingVertical: 3,
    alignSelf: 'flex-end',
  },
  readTimeText: {
    color: 'rgba(255,255,255,0.9)',
  },
  cardBody: {
    padding: Spacing[3],
    gap: Spacing[1],
  },
  badge: {
    marginBottom: Spacing[1],
  },
  cardTitle: {
    lineHeight: 20,
  },
  cardSubtitle: {
    marginTop: 2,
  },
});
