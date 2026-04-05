import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LEARN_ARTICLES, LEARN_CATEGORIES, LearnArticle } from '@/constants/learn-content';
import { Colors, Spacing, BorderRadius, Shadows } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';
import { Badge } from '@/components/ui/Badge';
import { DataLeaf } from '@/components/ui/DataLeaf';

// ─── Back arrow ────────────────────────────────────────────────────────────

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
  shaft: { width: 14, height: 2, backgroundColor: Colors.onSurface, borderRadius: 1 },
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

// ─── Inline bold parser ────────────────────────────────────────────────────

interface TextSegment {
  text: string;
  bold: boolean;
}

function parseInlineBold(line: string): TextSegment[] {
  const segments: TextSegment[] = [];
  const regex = /\*\*(.+?)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: line.slice(lastIndex, match.index), bold: false });
    }
    segments.push({ text: match[1], bold: true });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < line.length) {
    segments.push({ text: line.slice(lastIndex), bold: false });
  }

  return segments;
}

function RichText({ line, style }: { line: string; style?: object }) {
  const segments = parseInlineBold(line);
  return (
    <Typo variant="bodyLg" color={Colors.onSurface} style={style}>
      {segments.map((seg, i) =>
        seg.bold ? (
          <Typo key={i} variant="bodyLg" color={Colors.onSurface} style={markdownStyles.boldSegment}>
            {seg.text}
          </Typo>
        ) : (
          seg.text
        )
      )}
    </Typo>
  );
}

// ─── Markdown renderer ─────────────────────────────────────────────────────

type MarkdownBlock =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'bullet'; text: string }
  | { type: 'numbered'; num: number; text: string }
  | { type: 'paragraph'; text: string };

function parseMarkdownBlocks(content: string): MarkdownBlock[] {
  const lines = content.split('\n');
  const blocks: MarkdownBlock[] = [];
  let numCounter = 1;

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line) {
      numCounter = 1;
      continue;
    }

    if (line.startsWith('## ')) {
      blocks.push({ type: 'h2', text: line.slice(3) });
    } else if (line.startsWith('### ')) {
      blocks.push({ type: 'h3', text: line.slice(4) });
    } else if (line.startsWith('- ')) {
      blocks.push({ type: 'bullet', text: line.slice(2) });
    } else if (/^\d+\.\s/.test(line)) {
      const text = line.replace(/^\d+\.\s/, '');
      blocks.push({ type: 'numbered', num: numCounter++, text });
    } else {
      blocks.push({ type: 'paragraph', text: line });
    }
  }

  return blocks;
}

function MarkdownView({ content }: { content: string }) {
  const blocks = parseMarkdownBlocks(content);

  return (
    <View style={markdownStyles.container}>
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h2':
            return (
              <Typo
                key={i}
                variant="headlineSm"
                color={Colors.onSurface}
                style={markdownStyles.h2}
              >
                {block.text}
              </Typo>
            );

          case 'h3':
            return (
              <Typo
                key={i}
                variant="titleLg"
                color={Colors.onSurface}
                style={markdownStyles.h3}
              >
                {block.text}
              </Typo>
            );

          case 'bullet':
            return (
              <View key={i} style={markdownStyles.listRow}>
                <View style={markdownStyles.bullet} />
                <RichText line={block.text} style={markdownStyles.listText} />
              </View>
            );

          case 'numbered':
            return (
              <View key={i} style={markdownStyles.listRow}>
                <Typo
                  variant="bodyLg"
                  color={Colors.primary}
                  style={markdownStyles.numLabel}
                >
                  {block.num}.
                </Typo>
                <RichText line={block.text} style={markdownStyles.listText} />
              </View>
            );

          case 'paragraph':
            return (
              <RichText key={i} line={block.text} style={markdownStyles.paragraph} />
            );
        }
      })}
    </View>
  );
}

const markdownStyles = StyleSheet.create({
  container: {
    gap: Spacing[2],
  },
  h2: {
    marginTop: Spacing[5],
    marginBottom: Spacing[1],
  },
  h3: {
    marginTop: Spacing[4],
    marginBottom: Spacing[1],
  },
  paragraph: {
    lineHeight: 26,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing[2],
    paddingLeft: Spacing[1],
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
    marginTop: 9,
    flexShrink: 0,
  },
  numLabel: {
    minWidth: 24,
    marginTop: 1,
    flexShrink: 0,
    fontFamily: 'Lexend-SemiBold',
  },
  listText: {
    flex: 1,
    lineHeight: 26,
  },
  boldSegment: {
    fontFamily: 'Lexend-SemiBold',
  },
});

// ─── Article header strip ──────────────────────────────────────────────────

const ACCENT_BY_IMAGE_KEY: Record<string, string> = {
  anthracnose: '#7b003a',
  prevention: '#3b6934',
  stem_canker: '#9e1b51',
  growing: '#2d7a38',
  harvest: '#c23060',
};

function ArticleHero({ article }: { article: LearnArticle }) {
  const accent = ACCENT_BY_IMAGE_KEY[article.imageKey] ?? Colors.primary;
  const category = LEARN_CATEGORIES[article.category];

  return (
    <View style={[heroStyles.strip, { backgroundColor: accent }]}>
      <View style={heroStyles.circleLg} />
      <View style={heroStyles.circleSm} />
      <View style={heroStyles.content}>
        <Badge
          label={category.label}
          variant="custom"
          bgColor="rgba(255,255,255,0.2)"
          color="#fff"
          size="sm"
        />
        <Typo variant="headlineSm" color="#fff" style={heroStyles.title}>
          {article.title}
        </Typo>
        <Typo variant="bodySm" color="rgba(255,255,255,0.75)">
          {article.readingTime} min read
        </Typo>
      </View>
    </View>
  );
}

const heroStyles = StyleSheet.create({
  strip: {
    minHeight: 160,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'flex-end',
  },
  content: {
    padding: Spacing[5],
    gap: Spacing[2],
    zIndex: 1,
  },
  title: {
    marginTop: Spacing[1],
  },
  circleLg: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -80,
    right: -40,
  },
  circleSm: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -30,
    right: 80,
  },
});

// ─── Not found ─────────────────────────────────────────────────────────────

function ArticleNotFound() {
  const router = useRouter();
  return (
    <View style={notFoundStyles.container}>
      <Typo variant="headlineSm" color={Colors.onSurface} style={notFoundStyles.title}>
        Article not found
      </Typo>
      <Typo variant="bodyMd" color={Colors.onSurfaceVariant} style={notFoundStyles.body}>
        This article is no longer available.
      </Typo>
      <TouchableOpacity
        onPress={() => router.back()}
        style={notFoundStyles.link}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
      >
        <Typo variant="labelLg" color={Colors.primary}>
          Go back
        </Typo>
      </TouchableOpacity>
    </View>
  );
}

const notFoundStyles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing[6] },
  title: { marginBottom: Spacing[2], textAlign: 'center' },
  body: { textAlign: 'center', marginBottom: Spacing[4] },
  link: {},
});

// ─── Screen ────────────────────────────────────────────────────────────────

export default function ArticleDetailScreen() {
  const { articleId } = useLocalSearchParams<{ articleId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const article = LEARN_ARTICLES.find((a) => a.id === articleId);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header bar */}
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
        <Typo variant="titleMd" color={Colors.onSurface} style={styles.headerTitle}>
          Learn & Grow
        </Typo>
        <View style={styles.backButton} />
      </View>

      {!article ? (
        <ArticleNotFound />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: insets.bottom + Spacing[8] },
          ]}
        >
          {/* Coloured hero */}
          <ArticleHero article={article} />

          {/* Content */}
          <DataLeaf style={styles.contentCard}>
            <MarkdownView content={article.content} />
          </DataLeaf>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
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
    gap: Spacing[4],
    paddingBottom: Spacing[8],
  },
  contentCard: {
    marginHorizontal: Spacing[4],
    ...Shadows.ambientSm,
  },
});
