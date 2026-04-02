/**
 * Chat Service — SSE streaming client for OpenAI proxy.
 */
import type { ChatMessage, DetectionContext } from '@/types';

// Will be set from environment / config
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3001';

export interface StreamCallbacks {
  onToken: (token: string) => void;
  onComplete: () => void;
  onError: (error: Error) => void;
}

export async function streamChat(
  messages: ChatMessage[],
  context: DetectionContext,
  callbacks: StreamCallbacks,
  signal?: AbortSignal
): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream',
      },
      body: JSON.stringify({
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
        context,
      }),
      signal,
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    if (!response.body) {
      throw new Error('No response body');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6).trim();
          if (data === '[DONE]') {
            callbacks.onComplete();
            return;
          }
          try {
            const parsed = JSON.parse(data);
            const token = parsed?.choices?.[0]?.delta?.content ?? '';
            if (token) callbacks.onToken(token);
          } catch {
            // Malformed SSE chunk, skip
          }
        }
      }
    }

    callbacks.onComplete();
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      callbacks.onComplete();
    } else {
      callbacks.onError(err instanceof Error ? err : new Error('Chat failed'));
    }
  }
}

export const FALLBACK_MESSAGE =
  "I'm having trouble connecting to the AI service right now. Please check your internet connection and try again. In the meantime, you can refer to the Learn & Grow section for disease management guides.";
