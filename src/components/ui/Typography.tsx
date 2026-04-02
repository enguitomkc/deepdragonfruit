import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { Colors, Typography as TypographyTokens } from '@/constants/theme';

type TypographyVariant = keyof typeof TypographyTokens;

interface TypographyProps extends TextProps {
  variant: TypographyVariant;
  color?: string;
  children: React.ReactNode;
}

export function Typo({ variant, color, style, children, ...props }: TypographyProps) {
  const tokenStyle = TypographyTokens[variant];
  return (
    <Text
      style={[
        tokenStyle,
        { color: color ?? Colors.onSurface },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}

// Convenience wrappers for common variants
export const DisplayLg = (props: Omit<TypographyProps, 'variant'>) => (
  <Typo variant="displayLg" {...props} />
);

export const HeadlineMd = (props: Omit<TypographyProps, 'variant'>) => (
  <Typo variant="headlineMd" {...props} />
);

export const HeadlineSm = (props: Omit<TypographyProps, 'variant'>) => (
  <Typo variant="headlineSm" {...props} />
);

export const TitleLg = (props: Omit<TypographyProps, 'variant'>) => (
  <Typo variant="titleLg" {...props} />
);

export const TitleMd = (props: Omit<TypographyProps, 'variant'>) => (
  <Typo variant="titleMd" {...props} />
);

export const BodyLg = (props: Omit<TypographyProps, 'variant'>) => (
  <Typo variant="bodyLg" {...props} />
);

export const BodyMd = (props: Omit<TypographyProps, 'variant'>) => (
  <Typo variant="bodyMd" {...props} />
);

export const BodySm = (props: Omit<TypographyProps, 'variant'>) => (
  <Typo variant="bodySm" {...props} />
);

export const LabelLg = (props: Omit<TypographyProps, 'variant'>) => (
  <Typo variant="labelLg" {...props} />
);

export const LabelMd = (props: Omit<TypographyProps, 'variant'>) => (
  <Typo variant="labelMd" {...props} />
);
