import { useCallback, useRef } from 'react';
import { streamChat, FALLBACK_MESSAGE } from '@/services/chat';
import { useChatStore } from '@/store/useChatStore';
import type { ChatMessage, DetectionContext } from '@/types';

function generateMessageId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function useStreamingChat(scanId: string) {
  const { addMessage, updateStreamingMessage, finalizeStreamingMessage, setStreaming } =
    useChatStore();
  const abortRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(
    async (userContent: string, context: DetectionContext) => {
      // Add user message
      const userMessage: ChatMessage = {
        id: generateMessageId(),
        role: 'user',
        content: userContent,
        timestamp: Date.now(),
      };
      addMessage(scanId, userMessage);

      // Prepare streaming assistant message placeholder
      const assistantId = generateMessageId();
      const assistantMessage: ChatMessage = {
        id: assistantId,
        role: 'assistant',
        content: '',
        timestamp: Date.now(),
        isStreaming: true,
      };
      addMessage(scanId, assistantMessage);
      setStreaming(true, assistantId);

      // Cancel any previous request
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      // Get current messages for context window
      const currentMessages = useChatStore.getState().getMessages(scanId);

      let accumulated = '';

      await streamChat(
        currentMessages.filter((m) => !m.isStreaming),
        context,
        {
          onToken: (token) => {
            accumulated += token;
            updateStreamingMessage(scanId, assistantId, accumulated);
          },
          onComplete: () => {
            finalizeStreamingMessage(scanId, assistantId);
          },
          onError: (err) => {
            console.error('[useStreamingChat] Stream error:', err);
            updateStreamingMessage(scanId, assistantId, FALLBACK_MESSAGE);
            finalizeStreamingMessage(scanId, assistantId);
          },
        },
        controller.signal
      );
    },
    [scanId, addMessage, updateStreamingMessage, finalizeStreamingMessage, setStreaming]
  );

  const cancelStream = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  return { sendMessage, cancelStream };
}
