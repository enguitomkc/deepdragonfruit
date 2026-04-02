import React from 'react';
import { Tabs, useRouter, usePathname } from 'expo-router';
import { View, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { Colors, BorderRadius, Spacing, Typography } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';

// Simple SVG-free icon components using Unicode / emoji-free approach
function HomeIcon({ active }: { active: boolean }) {
  return (
    <View style={[iconStyles.base, active && iconStyles.activeContainer]}>
      <View style={[iconStyles.homeRoof, active && iconStyles.activeIcon]} />
      <View style={[iconStyles.homeBody, active && iconStyles.activeBody]} />
    </View>
  );
}

function ScanIcon({ active }: { active: boolean }) {
  return (
    <View style={[iconStyles.base, active && iconStyles.activeContainer]}>
      <View style={[iconStyles.scanOuter, active && iconStyles.activeScanOuter]}>
        <View style={[iconStyles.scanInner, active && iconStyles.activeScanInner]} />
      </View>
    </View>
  );
}

function LearnIcon({ active }: { active: boolean }) {
  return (
    <View style={[iconStyles.base, active && iconStyles.activeContainer]}>
      <View style={[iconStyles.bookCover, active && iconStyles.activeIcon]}>
        <View style={[iconStyles.bookLine, active && iconStyles.activeBookLine]} />
        <View style={[iconStyles.bookLine, active && iconStyles.activeBookLine, { width: 10 }]} />
      </View>
    </View>
  );
}

const iconStyles = StyleSheet.create({
  base: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  activeContainer: {
    backgroundColor: `${Colors.primaryContainer}22`,
  },
  homeRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: Colors.onSurfaceVariant,
    marginBottom: 1,
  },
  activeIcon: {
    borderBottomColor: Colors.primary,
  },
  homeBody: {
    width: 10,
    height: 8,
    backgroundColor: Colors.onSurfaceVariant,
    borderRadius: 1,
  },
  activeBody: {
    backgroundColor: Colors.primary,
  },
  scanOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2.5,
    borderColor: Colors.onSurfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeScanOuter: {
    borderColor: Colors.primary,
  },
  scanInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.onSurfaceVariant,
  },
  activeScanInner: {
    backgroundColor: Colors.primary,
  },
  bookCover: {
    width: 16,
    height: 18,
    backgroundColor: Colors.onSurfaceVariant,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  bookLine: {
    width: 12,
    height: 2,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 1,
  },
  activeBookLine: {
    backgroundColor: Colors.onPrimary,
  },
});

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' },
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarLabel: 'Home',
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          title: 'Scan',
          tabBarLabel: 'Scan',
        }}
      />
      <Tabs.Screen
        name="learn"
        options={{
          title: 'Learn',
          tabBarLabel: 'Learn',
        }}
      />
    </Tabs>
  );
}

function CustomTabBar({ state, navigation }: any) {
  const insets = useSafeAreaInsets();
  const tabs = [
    { key: 'index', label: 'Home', icon: HomeIcon, route: '/(tabs)/' },
    { key: 'scan', label: 'Scan', icon: ScanIcon, route: '/(tabs)/scan' },
    { key: 'learn', label: 'Learn', icon: LearnIcon, route: '/(tabs)/learn' },
  ];

  return (
    <View
      style={[
        dockStyles.wrapper,
        { bottom: Math.max(insets.bottom, Spacing[2]) + Spacing[2] },
      ]}
      pointerEvents="box-none"
    >
      <BlurView intensity={50} tint="light" style={dockStyles.blur}>
        <View style={dockStyles.dock}>
          {state.routes.map((route: any, index: number) => {
            const tab = tabs[index];
            const isActive = state.index === index;
            const IconComponent = tab?.icon;

            return (
              <TouchableOpacity
                key={route.key}
                style={dockStyles.tab}
                onPress={() => navigation.navigate(route.name)}
                activeOpacity={0.7}
                accessibilityRole="tab"
                accessibilityState={{ selected: isActive }}
                accessibilityLabel={tab?.label}
              >
                {IconComponent && <IconComponent active={isActive} />}
                <Typo
                  variant="labelSm"
                  style={{
                    color: isActive ? Colors.primary : Colors.onSurfaceVariant,
                    marginTop: 2,
                  }}
                >
                  {tab?.label}
                </Typo>
              </TouchableOpacity>
            );
          })}
        </View>
      </BlurView>
    </View>
  );
}

const dockStyles = StyleSheet.create({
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
    backgroundColor: `${Colors.surfaceContainerLowest}E6`,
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
    paddingVertical: 4,
  },
});
