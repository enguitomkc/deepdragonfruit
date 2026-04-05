import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Colors, BorderRadius, Spacing, Typography } from '@/constants/theme';
import type { ChatMessage } from '@/types';

interface ChatBubbleProps {
  message: ChatMessage;
}

/**
 * Renders a single line with optional **bold** inline segments.
 */
function InlineLine({ text, baseStyle }: { text: string; baseStyle: object }) {
  const parts = text.split(/(\*\*[^*]*\*\*)/g);
  if (parts.length === 1) {
    return <Text style={baseStyle}>{text}</Text>;
  }
  return (
    <Text style={baseStyle}>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <Text key={i} style={styles.bold}>
              {part.slice(2, -2)}
            </Text>
          );
        }
        return part;
      })}
    </Text>
  );
}

function TypingIndicator() {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(anim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      })
    );
    loop.start();
    return () => loop.stop();
  }, [anim]);

  return (
    <View style={styles.typingDots}>
      {[0, 1, 2].map((i) => (
        <Animated.View
          key={i}
          style={[
            styles.typingDot,
            {
              opacity: anim.interpolate({
                inputRange: [
                  Math.max(0, i * 0.25),
                  Math.min(1, (i + 1) * 0.25),
                  0.85,
                  1,
                ],
                outputRange: [0.25, 1, 0.25, 0.25],
                extrapolate: 'clamp',
              }),
            },
          ]}
        />
      ))}
    </View>
  );
}

function BlinkingCursor() {
  const anim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 0, duration: 450, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 1, duration: 450, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [anim]);

  return <Animated.Text style={[styles.cursor, { opacity: anim }]}>|</Animated.Text>;
}

function AssistantContent({
  content,
  isStreaming,
}: {
  content: string;
  isStreaming?: boolean;
}) {
  const showTypingIndicator = isStreaming && content.length === 0;
  const showCursor = isStreaming && content.length > 0;

  if (showTypingIndicator) {
    return <TypingIndicator />;
  }

  const lines = content.split('\n');

  return (
    <View style={styles.assistantContentWrapper}>
      {lines.map((line, i) => {
        if (line.startsWith('## ')) {
          return (
            <Text key={i} style={styles.mdH2}>
              {line.slice(3)}
            </Text>
          );
        }
        if (line.startsWith('# ')) {
          return (
            <Text key={i} style={styles.mdH1}>
              {line.slice(2)}
            </Text>
          );
        }
        if (line.startsWith('- ') || line.startsWith('• ')) {
          return (
            <View key={i} style={styles.bulletRow}>
              <Text style={styles.bulletDot}>•</Text>
              <InlineLine text={line.slice(2)} baseStyle={styles.mdBody} />
            </View>
          );
        }
        if (line.trim() === '') {
          return <View key={i} style={styles.lineSpacer} />;
        }
        return <InlineLine key={i} text={line} baseStyle={styles.mdBody} />;
      })}
      {showCursor && <BlinkingCursor />}
    </View>
  );
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <View style={styles.userWrapper}>
        <View style={styles.userBubble}>
          <Text style={styles.userText}>{message.content}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.assistantWrapper}>
      <View style={styles.avatarCircle}>
        <Text style={styles.avatarText}>AI</Text>
      </View>
      <View style={styles.assistantBubble}>
        <AssistantContent
          content={message.content}
          isStreaming={message.isStreaming}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  userWrapper: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing[4],
    marginVertical: Spacing[1],
  },
  userBubble: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    borderBottomRightRadius: BorderRadius.sm,
    paddingHorizontal: Spacing[4],
    paddingVertical: Spacing[3],
    maxWidth: '82%',
  },
  userText: {
    ...Typography.bodyMd,
    color: Colors.onPrimary,
    lineHeight: 22,
  },
  assistantWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing[4],
    marginVertical: Spacing[1],
    gap: Spacing[2],
  },
  avatarCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    flexShrink: 0,
  },
  avatarText: {
    fontFamily: 'Manrope-Bold',
    fontSize: 10,
    lineHeight: 13,
    color: Colors.onPrimary,
    letterSpacing: 0.5,
  },
  assistantBubble: {
    backgroundColor: Colors.surfaceContainerHigh,
    borderRadius: BorderRadius.lg,
    borderBottomLeftRadius: BorderRadius.sm,
    paddingHorizontal: Spacing[4],
    paddingVertical: Spacing[3],
    flex: 1,
  },
  assistantContentWrapper: {
    gap: 3,
  },
  mdH1: {
    ...Typography.titleLg,
    color: Colors.onSurface,
    marginBottom: 2,
    marginTop: 2,
  },
  mdH2: {
    ...Typography.titleMd,
    color: Colors.onSurface,
    marginBottom: 2,
    marginTop: 4,
  },
  mdBody: {
    ...Typography.bodyMd,
    color: Colors.onSurface,
    lineHeight: 22,
  },
  bold: {
    fontFamily: 'Lexend-SemiBold',
  },
  bulletRow: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'flex-start',
  },
  bulletDot: {
    ...Typography.bodyMd,
    color: Colors.primary,
    lineHeight: 22,
    width: 12,
    flexShrink: 0,
  },
  lineSpacer: {
    height: 4,
  },
  cursor: {
    ...Typography.bodyMd,
    color: Colors.primary,
    lineHeight: 22,
  },
  typingDots: {
    flexDirection: 'row',
    gap: 5,
    paddingVertical: Spacing[1],
  },
  typingDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
});
