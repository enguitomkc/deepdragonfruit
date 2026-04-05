import React from 'react';
import { View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Colors, BorderRadius, Spacing } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';

const DISEASE_PROMPTS = [
  'How do I treat this?',
  'What caused this infection?',
  'Can it spread to other plants?',
  'What preventive steps should I take?',
];

const HEALTHY_PROMPTS = [
  'How do I keep my plant thriving?',
  'What diseases should I watch for?',
  'Best care practices for dragon fruit?',
  'When should I scan again?',
];

interface SuggestedPromptsProps {
  isHealthy: boolean;
  onSelect: (prompt: string) => void;
  visible: boolean;
}

export function SuggestedPrompts({
  isHealthy,
  onSelect,
  visible,
}: SuggestedPromptsProps) {
  if (!visible) return null;

  const prompts = isHealthy ? HEALTHY_PROMPTS : DISEASE_PROMPTS;

  return (
    <View style={styles.container}>
      <Typo variant="labelMd" color={Colors.onSurfaceVariant} style={styles.label}>
        Suggested questions
      </Typo>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {prompts.map((prompt) => (
          <TouchableOpacity
            key={prompt}
            style={styles.chip}
            onPress={() => onSelect(prompt)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={prompt}
          >
            <Typo variant="labelLg" color={Colors.primary}>
              {prompt}
            </Typo>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: Spacing[2],
  },
  label: {
    paddingHorizontal: Spacing[4],
    marginBottom: Spacing[2],
    letterSpacing: 0.5,
  },
  scroll: {
    paddingHorizontal: Spacing[4],
    gap: Spacing[2],
    paddingBottom: 2,
  },
  chip: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    paddingHorizontal: Spacing[4],
    paddingVertical: Spacing[2],
  },
});
