import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { Colors, BorderRadius, Spacing, Typography } from '@/constants/theme';
import { Typo } from './Typography';

type BadgeVariant = 'healthy' | 'diseased' | 'warning' | 'neutral' | 'custom';

interface BadgeProps extends ViewProps {
  label: string;
  variant?: BadgeVariant;
  color?: string;
  bgColor?: string;
  size?: 'sm' | 'md';
}

const variantStyles: Record<BadgeVariant, { bg: string; text: string }> = {
  healthy: { bg: Colors.secondaryContainer, text: Colors.onSecondaryContainer },
  diseased: { bg: Colors.errorContainer, text: Colors.error },
  warning: { bg: '#fff3cd', text: '#7b6e00' },
  neutral: { bg: Colors.surfaceContainerHighest, text: Colors.onSurfaceVariant },
  custom: { bg: Colors.surfaceContainerHigh, text: Colors.onSurface },
};

export function Badge({
  label,
  variant = 'neutral',
  color,
  bgColor,
  size = 'md',
  style,
  ...props
}: BadgeProps) {
  const { bg, text } = variantStyles[variant];
  const isSm = size === 'sm';

  return (
    <View
      style={[
        styles.base,
        isSm ? styles.sm : styles.md,
        { backgroundColor: bgColor ?? bg },
        style,
      ]}
      {...props}
    >
      <Typo
        variant={isSm ? 'labelSm' : 'labelMd'}
        style={{ color: color ?? text }}
      >
        {label}
      </Typo>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },
  md: {
    paddingHorizontal: Spacing[3],
    paddingVertical: Spacing[1],
  },
  sm: {
    paddingHorizontal: Spacing[2],
    paddingVertical: 2,
  },
});
