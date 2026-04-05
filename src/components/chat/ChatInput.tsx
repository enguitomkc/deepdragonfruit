import React, { useState, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { Colors, BorderRadius, Spacing, Typography } from '@/constants/theme';

interface ChatInputProps {
  onSend: (text: string) => void;
  onCancel: () => void;
  isStreaming: boolean;
  disabled?: boolean;
}

function SendIcon() {
  return (
    <View
      style={{
        width: 0,
        height: 0,
        borderTopWidth: 7,
        borderBottomWidth: 7,
        borderLeftWidth: 12,
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        borderLeftColor: Colors.onPrimary,
        marginLeft: 2,
      }}
    />
  );
}

function StopIcon() {
  return (
    <View
      style={{
        width: 13,
        height: 13,
        backgroundColor: Colors.onPrimary,
        borderRadius: 2,
      }}
    />
  );
}

export function ChatInput({
  onSend,
  onCancel,
  isStreaming,
  disabled,
}: ChatInputProps) {
  const [text, setText] = useState('');
  const inputRef = useRef<TextInput>(null);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText('');
  };

  const canSend = text.trim().length > 0 && !isStreaming && !disabled;

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <TextInput
          ref={inputRef}
          style={styles.input}
          placeholder="Ask about your plant..."
          placeholderTextColor={`${Colors.onSurfaceVariant}88`}
          value={text}
          onChangeText={setText}
          multiline
          maxLength={500}
          returnKeyType="default"
          editable={!isStreaming && !disabled}
        />
        {isStreaming ? (
          <TouchableOpacity
            style={styles.actionButton}
            onPress={onCancel}
            activeOpacity={0.8}
            accessibilityLabel="Stop generating"
          >
            <StopIcon />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.actionButton, !canSend && styles.actionButtonDisabled]}
            onPress={handleSend}
            disabled={!canSend}
            activeOpacity={0.8}
            accessibilityLabel="Send message"
          >
            <SendIcon />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing[4],
    paddingTop: Spacing[2],
    paddingBottom: Platform.OS === 'ios' ? Spacing[2] : Spacing[3],
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceContainerHigh,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: BorderRadius.xl,
    paddingLeft: Spacing[4],
    paddingRight: Spacing[2],
    paddingVertical: Spacing[2],
    minHeight: 52,
    gap: Spacing[2],
  },
  input: {
    flex: 1,
    ...Typography.bodyMd,
    color: Colors.onSurface,
    maxHeight: 120,
    paddingVertical: Platform.OS === 'ios' ? 6 : 4,
    lineHeight: 22,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginBottom: 2,
  },
  actionButtonDisabled: {
    backgroundColor: Colors.surfaceContainerHighest,
  },
});
