import React from 'react';
import { View, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, BorderRadius, Spacing, Typography } from '@/constants/theme';
import { Typo } from './Typography';

export interface DockTab {
  key: string;
  label: string;
  icon: (active: boolean) => React.ReactNode;
}

interface FloatingDockProps {
  tabs: DockTab[];
  activeTab: string;
  onTabPress: (key: string) => void;
}

/**
 * Floating Dock navigation per DESIGN.md:
 * - surface_container_lowest at 90% opacity with backdrop blur
 * - 1.4rem (Spacing 4) margin from bottom and sides
 * - Full border-radius
 */
export function FloatingDock({ tabs, activeTab, onTabPress }: FloatingDockProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.wrapper,
        { bottom: Math.max(insets.bottom, Spacing[4]) + Spacing[2] },
      ]}
      pointerEvents="box-none"
    >
      <BlurView
        intensity={60}
        tint="light"
        style={styles.blur}
      >
        <View style={styles.dock}>
          {tabs.map((tab) => {
            const isActive = tab.key === activeTab;
            return (
              <TouchableOpacity
                key={tab.key}
                style={styles.tab}
                onPress={() => onTabPress(tab.key)}
                activeOpacity={0.7}
                accessibilityRole="tab"
                accessibilityState={{ selected: isActive }}
                accessibilityLabel={tab.label}
              >
                {tab.icon(isActive)}
                <Typo
                  variant="labelSm"
                  style={[
                    styles.tabLabel,
                    { color: isActive ? Colors.primary : Colors.onSurfaceVariant },
                  ]}
                >
                  {tab.label}
                </Typo>
              </TouchableOpacity>
            );
          })}
        </View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: Spacing[4],
    right: Spacing[4],
    zIndex: 100,
  },
  blur: {
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  dock: {
    flexDirection: 'row',
    backgroundColor: `${Colors.surfaceContainerLowest}E6`, // 90% opacity
    borderRadius: BorderRadius.full,
    paddingVertical: Spacing[2],
    paddingHorizontal: Spacing[3],
    alignItems: 'center',
    justifyContent: 'space-around',
    minHeight: 64,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    paddingVertical: Spacing[1],
    gap: 2,
  },
  tabLabel: {
    letterSpacing: 0.3,
  },
});
