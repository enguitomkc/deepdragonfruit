import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  LEARN_ARTICLES,
  LEARN_CATEGORIES,
  LearnArticle,
  LearnCategory,
} from '@/constants/learn-content';
import { Colors, Spacing, BorderRadius, Shadows } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';
import { Badge } from '@/components/ui/Badge';
import { DataLeaf } from '@/components/ui/DataLeaf';

// ─── Accent colour map ─────────────────────────────────────────────────────

const ACCENT_BY_IMAGE_KEY: Record<string, string> = {
  anthracnose: '#7b003a',
  prevention: '#3b6934',
  stem_canker: '#9e1b51',
  growing: '#2d7a38',
  harvest: '#c23060',
};

// ─── Category filter bar ───────────────────────────────────────────────────

const ALL_FILTER = 'all' as const;
type FilterValue = LearnCategory | typeof ALL_FILTER;

function CategoryFilter({
  selected,
  onChange,
}: {
  selected: FilterValue;
  onChange: (v: FilterValue) => void;
}) {
  const filters: { key: FilterValue; label: string }[] = [
    { key: ALL_FILTER, label: 'All' },
    ...Object.entries(LEARN_CATEGORIES).map(([key, val]) => ({
      key: key as LearnCategory,
      label: val.label,
    })),
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={filterStyles.bar}
    >
      {filters.map((f) => {
        const isActive = selected === f.key;
        return (
          <TouchableOpacity
            key={f.key}
            style={[
              filterStyles.chip,
              isActive && filterStyles.chipActive,
            ]}
            onPress={() => onChange(f.key)}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
          >
            <Typo
              variant="labelMd"
              color={isActive ? Colors.onPrimary : Colors.onSurfaceVariant}
            >
              {f.label}
            </Typo>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const filterStyles = StyleSheet.create({
  bar: {
    gap: Spacing[2],
    paddingHorizontal: Spacing[4],
    paddingBottom: Spacing[1],
  },
  chip: {
    paddingHorizontal: Spacing[3],
    paddingVertical: Spacing[2],
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surfaceContainerHigh,
    minHeight: 36,
    justifyContent: 'center',
  },
  chipActive: {
    backgroundColor: Colors.primary,
  },
});

// ─── Article row card ──────────────────────────────────────────────────────

function ArticleRow({
  article,
  onPress,
}: {
  article: LearnArticle;
  onPress: () => void;
}) {
  const accent = ACCENT_BY_IMAGE_KEY[article.imageKey] ?? Colors.primary;
  const category = LEARN_CATEGORIES[article.category];

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.82}>
      <DataLeaf padding={0} style={[styles.articleRow, Shadows.ambientSm]}>
        {/* Coloured accent strip */}
        <View style={[styles.accentStrip, { backgroundColor: accent }]}>
          <View style={styles.stripCircle} />
          <View style={styles.readTimePill}>
            <Typo variant="labelSm" style={styles.readTimeText}>
              {article.readingTime} min
            </Typo>
          </View>
        </View>

        {/* Text content */}
        <View style={styles.rowBody}>
          <Badge
            label={category.label}
            variant="custom"
            bgColor={`${accent}1a`}
            color={accent}
            size="sm"
            style={styles.badge}
          />
          <Typo variant="titleMd" color={Colors.onSurface} numberOfLines={2} style={styles.rowTitle}>
            {article.title}
          </Typo>
          <Typo variant="bodySm" color={Colors.onSurfaceVariant} numberOfLines={2}>
            {article.subtitle}
          </Typo>
        </View>
      </DataLeaf>
    </TouchableOpacity>
  );
}

// ─── Empty state ───────────────────────────────────────────────────────────

function EmptyFilter() {
  return (
    <DataLeaf style={styles.emptyCard} padding={Spacing[8]}>
      <Typo variant="titleMd" color={Colors.onSurface} style={styles.emptyTitle}>
        No articles in this category
      </Typo>
      <Typo variant="bodyMd" color={Colors.onSurfaceVariant} style={styles.emptyBody}>
        More guides are on the way. Check back soon.
      </Typo>
    </DataLeaf>
  );
}

// ─── Screen ────────────────────────────────────────────────────────────────

export default function LearnScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState<FilterValue>(ALL_FILTER);

  const articles =
    filter === ALL_FILTER
      ? LEARN_ARTICLES
      : LEARN_ARTICLES.filter((a) => a.category === filter);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: 100 + insets.bottom },
        ]}
        stickyHeaderIndices={[1]}
      >
        {/* Page header */}
        <View style={styles.pageHeader}>
          <Typo variant="headlineMd" color={Colors.onSurface}>
            Learn & Grow
          </Typo>
          <Typo variant="bodyMd" color={Colors.onSurfaceVariant} style={styles.headerSubtitle}>
            Disease guides, treatment tips, and growing advice
          </Typo>
        </View>

        {/* Sticky category filter */}
        <View style={styles.filterWrapper}>
          <CategoryFilter selected={filter} onChange={setFilter} />
        </View>

        {/* Article list */}
        <View style={styles.articleList}>
          {articles.length === 0 ? (
            <EmptyFilter />
          ) : (
            articles.map((article) => (
              <ArticleRow
                key={article.id}
                article={article}
                onPress={() => router.push(`/learn/${article.id}`)}
              />
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  scrollContent: {
    gap: 0,
  },
  pageHeader: {
    paddingHorizontal: Spacing[4],
    paddingTop: Spacing[3],
    paddingBottom: Spacing[4],
    gap: Spacing[1],
  },
  headerSubtitle: {
    marginTop: 2,
  },
  filterWrapper: {
    backgroundColor: Colors.surface,
    paddingTop: Spacing[2],
    paddingBottom: Spacing[3],
  },
  articleList: {
    paddingHorizontal: Spacing[4],
    paddingTop: Spacing[2],
    gap: Spacing[3],
  },
  articleRow: {
    flexDirection: 'row',
    overflow: 'hidden',
  },
  accentStrip: {
    width: 80,
    flexShrink: 0,
    position: 'relative',
    overflow: 'hidden',
    justifyContent: 'flex-end',
    padding: Spacing[2],
  },
  stripCircle: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.1)',
    top: -20,
    left: -20,
  },
  readTimePill: {
    backgroundColor: 'rgba(0,0,0,0.22)',
    borderRadius: BorderRadius.full,
    paddingHorizontal: 6,
    paddingVertical: 3,
    alignSelf: 'flex-end',
  },
  readTimeText: {
    color: 'rgba(255,255,255,0.9)',
  },
  rowBody: {
    flex: 1,
    padding: Spacing[3],
    gap: Spacing[1],
  },
  badge: {
    marginBottom: 2,
    alignSelf: 'flex-start',
  },
  rowTitle: {
    lineHeight: 22,
  },
  emptyCard: {
    alignItems: 'center',
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: Spacing[2],
  },
  emptyBody: {
    textAlign: 'center',
  },
});
