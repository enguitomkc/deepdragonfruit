import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { Colors, BorderRadius, Shadows, Spacing } from '@/constants/theme';

interface DataLeafProps extends ViewProps {
  shadow?: boolean;
  padding?: number;
  children?: React.ReactNode;
}

/**
 * The "Data Leaf" card component per DESIGN.md.
 * - surface_container_high background
 * - lg (16px) corner radius
 * - No divider lines inside
 * - Uses spacing for internal grouping
 */
export function DataLeaf({
  shadow = true,
  padding = Spacing[4],
  style,
  children,
  ...props
}: DataLeafProps) {
  return (
    <View
      style={[
        styles.leaf,
        shadow && Shadows.ambientSm,
        { padding },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  leaf: {
    backgroundColor: Colors.surfaceContainerHigh,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
});
