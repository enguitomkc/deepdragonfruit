import React from 'react';
import {
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, BorderRadius, Typography, Spacing, TouchTargets } from '@/constants/theme';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends TouchableOpacityProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  children: React.ReactNode;
  fullWidth?: boolean;
}

const sizeStyles: Record<ButtonSize, { height: number; paddingHorizontal: number; gap: number }> = {
  sm: { height: 48, paddingHorizontal: Spacing[4], gap: Spacing[2] },
  md: { height: 56, paddingHorizontal: Spacing[6], gap: Spacing[2] },
  lg: { height: TouchTargets.preferred, paddingHorizontal: Spacing[8], gap: Spacing[3] },
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconPosition = 'left',
  children,
  fullWidth = false,
  style,
  disabled,
  ...props
}: ButtonProps) {
  const sizeStyle = sizeStyles[size];
  const isDisabled = disabled || loading;

  const labelStyle = {
    ...Typography.labelLg,
    color:
      variant === 'primary'
        ? Colors.onPrimary
        : variant === 'secondary'
        ? Colors.onSecondaryContainer
        : variant === 'danger'
        ? Colors.onError
        : Colors.primary,
  };

  const content = (
    <View
      style={[
        styles.inner,
        { gap: sizeStyle.gap },
        iconPosition === 'right' && styles.reverseRow,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? Colors.onPrimary : Colors.primary}
          size="small"
        />
      ) : (
        <>
          {icon && iconPosition === 'left' && icon}
          <Text style={labelStyle}>{children}</Text>
          {icon && iconPosition === 'right' && icon}
        </>
      )}
    </View>
  );

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        activeOpacity={0.85}
        disabled={isDisabled}
        style={[
          styles.base,
          { height: sizeStyle.height, paddingHorizontal: sizeStyle.paddingHorizontal },
          fullWidth && styles.fullWidth,
          isDisabled && styles.disabled,
          style,
        ]}
        {...props}
      >
        <LinearGradient
          colors={[Colors.primary, Colors.primaryContainer]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFill, styles.gradient]}
        />
        {content}
      </TouchableOpacity>
    );
  }

  const bgColor =
    variant === 'secondary'
      ? Colors.secondaryContainer
      : variant === 'danger'
      ? Colors.errorContainer
      : 'transparent';

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      disabled={isDisabled}
      style={[
        styles.base,
        { backgroundColor: bgColor, height: sizeStyle.height, paddingHorizontal: sizeStyle.paddingHorizontal },
        variant === 'ghost' && styles.ghost,
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        style,
      ]}
      {...props}
    >
      {content}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reverseRow: {
    flexDirection: 'row-reverse',
  },
  gradient: {
    borderRadius: BorderRadius.md,
  },
  ghost: {
    borderWidth: 1.5,
    borderColor: Colors.outlineVariant,
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.5,
  },
});
