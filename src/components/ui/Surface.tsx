import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { Colors, BorderRadius, Shadows } from '@/constants/theme';

type SurfaceLevel =
  | 'base'
  | 'low'
  | 'default'
  | 'high'
  | 'highest'
  | 'lowest'
  | 'bright'
  | 'dim';

interface SurfaceProps extends ViewProps {
  level?: SurfaceLevel;
  shadow?: boolean;
  radius?: keyof typeof BorderRadius;
  children?: React.ReactNode;
}

const surfaceColors: Record<SurfaceLevel, string> = {
  base: Colors.surface,
  lowest: Colors.surfaceContainerLowest,
  low: Colors.surfaceContainerLow,
  default: Colors.surfaceContainer,
  high: Colors.surfaceContainerHigh,
  highest: Colors.surfaceContainerHighest,
  bright: Colors.surfaceBright,
  dim: Colors.surfaceDim,
};

export function Surface({
  level = 'default',
  shadow = false,
  radius,
  style,
  children,
  ...props
}: SurfaceProps) {
  return (
    <View
      style={[
        { backgroundColor: surfaceColors[level] },
        radius !== undefined && { borderRadius: BorderRadius[radius] },
        shadow && Shadows.ambient,
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}
