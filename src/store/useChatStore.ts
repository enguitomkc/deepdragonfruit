import { create } from 'zustand';
import type { ChatMessage } from '@/types';

interface ChatState {
  messagesByScanId: Record<string, ChatMessage[]>;
  streamingMessageId: string | null;
  isStreaming: boolean;

  getMessages: (scanId: string) => ChatMessage[];
  addMessage: (scanId: string, message: ChatMessage) => void;
  updateStreamingMessage: (scanId: string, id: string, content: string) => void;
  finalizeStreamingMessage: (scanId: string, id: string) => void;
  setStreaming: (streaming: boolean, messageId?: string) => void;
  clearChat: (scanId: string) => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  messagesByScanId: {},
  streamingMessageId: null,
  isStreaming: false,

  getMessages: (scanId) => get().messagesByScanId[scanId] ?? [],

  addMessage: (scanId, message) => {
    const current = get().messagesByScanId[scanId] ?? [];
    set({
      messagesByScanId: {
        ...get().messagesByScanId,
        [scanId]: [...current, message],
      },
    });
  },

  updateStreamingMessage: (scanId, id, content) => {
    const current = get().messagesByScanId[scanId] ?? [];
    set({
      messagesByScanId: {
        ...get().messagesByScanId,
        [scanId]: current.map((m) =>
          m.id === id ? { ...m, content, isStreaming: true } : m
        ),
      },
    });
  },

  finalizeStreamingMessage: (scanId, id) => {
    const current = get().messagesByScanId[scanId] ?? [];
    set({
      messagesByScanId: {
        ...get().messagesByScanId,
        [scanId]: current.map((m) =>
          m.id === id ? { ...m, isStreaming: false } : m
        ),
      },
      isStreaming: false,
      streamingMessageId: null,
    });
  },

  setStreaming: (streaming, messageId) => {
    set({ isStreaming: streaming, streamingMessageId: messageId ?? null });
  },

  clearChat: (scanId) => {
    const { [scanId]: _, ...rest } = get().messagesByScanId;
    set({ messagesByScanId: rest });
  },
}));
