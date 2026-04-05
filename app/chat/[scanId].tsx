import React, { useEffect, useRef, useCallback, useState, useMemo } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, BorderRadius } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';
import { ChatBubble } from '@/components/chat/ChatBubble';
import { SuggestedPrompts } from '@/components/chat/SuggestedPrompts';
import { ChatInput } from '@/components/chat/ChatInput';
import { useChatStore } from '@/store/useChatStore';
import { useStreamingChat } from '@/hooks/useStreamingChat';
import { useScanStore } from '@/store/useScanStore';
import { getDiseaseInfo } from '@/constants/diseases';
import type { ChatMessage, DetectionContext } from '@/types';

// Stable empty array for Zustand selector when no messages exist yet
const EMPTY_MESSAGES: ChatMessage[] = [];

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

export default function ChatScreen() {
  const { scanId } = useLocalSearchParams<{ scanId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { getScanById, currentScan } = useScanStore();
  const scan =
    (scanId ? getScanById(scanId) : null) ??
    (currentScan?.id === scanId ? currentScan : null);

  const diseaseInfo = scan ? getDiseaseInfo(scan.result.disease) : null;

  const context = useMemo<DetectionContext>(
    () => ({
      disease: scan?.result.disease ?? 'unknown',
      confidence: scan?.result.confidence ?? 0,
      symptoms: diseaseInfo?.symptoms ?? [],
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [scan?.result.disease, scan?.result.confidence]
  );

  const messages = useChatStore(
    (s) => s.messagesByScanId[scanId ?? ''] ?? EMPTY_MESSAGES
  );
  const isStreaming = useChatStore((s) => s.isStreaming);

  const { sendMessage, cancelStream } = useStreamingChat(scanId ?? '');

  const listRef = useRef<FlatList<ChatMessage>>(null);
  const hasInitialized = useRef(false);
  const [showSuggestedPrompts, setShowSuggestedPrompts] = useState(false);

  // Auto-send initial greeting message on first open
  useEffect(() => {
    if (!scanId || hasInitialized.current) return;
    hasInitialized.current = true;
    if (messages.length === 0) {
      const initialPrompt = diseaseInfo?.isHealthy
        ? "I just scanned my dragon fruit plant and it looks healthy! Can you give me tips to keep it thriving?"
        : `I just scanned my dragon fruit plant. Can you analyze the diagnosis and tell me what I should do?`;
      sendMessage(initialPrompt, context);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scanId]);

  // Show suggested prompts after the first AI response completes
  useEffect(() => {
    const hasCompletedAssistantMessage = messages.some(
      (m) => m.role === 'assistant' && !m.isStreaming && m.content.length > 0
    );
    if (hasCompletedAssistantMessage && !isStreaming) {
      setShowSuggestedPrompts(true);
    }
  }, [messages, isStreaming]);

  const handleSend = useCallback(
    (text: string) => {
      setShowSuggestedPrompts(false);
      sendMessage(text, context);
    },
    [sendMessage, context]
  );

  const handleSuggestedPrompt = useCallback(
    (prompt: string) => {
      setShowSuggestedPrompts(false);
      sendMessage(prompt, context);
    },
    [sendMessage, context]
  );

  const renderMessage = useCallback(
    ({ item }: { item: ChatMessage }) => <ChatBubble message={item} />,
    []
  );

  const keyExtractor = useCallback((item: ChatMessage) => item.id, []);

  const isHealthy = diseaseInfo?.isHealthy ?? false;
  const headerSubtitle = diseaseInfo
    ? isHealthy
      ? 'Healthy Plant'
      : diseaseInfo.displayName
    : null;

  return (
    <KeyboardAvoidingView
      style={styles.keyboardView}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.back()}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <BackArrow />
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Typo variant="titleMd" color={Colors.onSurface} numberOfLines={1}>
              AI Expert Chat
            </Typo>
            {headerSubtitle && (
              <View style={[styles.subtitleBadge, { backgroundColor: isHealthy ? Colors.secondaryContainer : Colors.errorContainer }]}>
                <Typo
                  variant="labelSm"
                  color={isHealthy ? Colors.secondary : Colors.error}
                  numberOfLines={1}
                >
                  {headerSubtitle}
                </Typo>
              </View>
            )}
          </View>

          {/* Balance spacer */}
          <View style={styles.headerButton} />
        </View>

        {/* Message list */}
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={keyExtractor}
          renderItem={renderMessage}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => {
            listRef.current?.scrollToEnd({ animated: true });
          }}
          onLayout={() => {
            listRef.current?.scrollToEnd({ animated: false });
          }}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <ActivityIndicator size="small" color={Colors.primary} />
              <Typo
                variant="bodyMd"
                color={Colors.onSurfaceVariant}
                style={styles.emptyText}
              >
                Starting your consultation...
              </Typo>
            </View>
          }
        />

        {/* Suggested prompts */}
        <SuggestedPrompts
          isHealthy={isHealthy}
          onSelect={handleSuggestedPrompt}
          visible={showSuggestedPrompts && !isStreaming}
        />

        {/* Input bar */}
        <View style={{ paddingBottom: insets.bottom }}>
          <ChatInput
            onSend={handleSend}
            onCancel={cancelStream}
            isStreaming={isStreaming}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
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
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceContainerHigh,
  },
  headerButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing[1],
  },
  subtitleBadge: {
    paddingHorizontal: Spacing[2],
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  listContent: {
    paddingTop: Spacing[3],
    paddingBottom: Spacing[4],
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing[3],
    paddingVertical: Spacing[16],
  },
  emptyText: {
    textAlign: 'center',
  },
});
