import React from 'react';
import { Tabs, useRouter, usePathname } from 'expo-router';
import { View, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Colors, BorderRadius, Spacing, Typography } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';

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

  if (state.routes[state.index]?.name === 'scan') return null;

  const tabs = [
    { key: 'index', label: 'Home',  icon: 'home'  as const, iconOutline: 'home-outline'  as const },
    { key: 'scan',  label: 'Scan',  icon: 'scan'  as const, iconOutline: 'scan-outline'  as const },
    { key: 'learn', label: 'Learn', icon: 'book'  as const, iconOutline: 'book-outline'  as const },
  ];

  return (
    <View
      style={[
        dockStyles.wrapper,
        { bottom: Math.max(insets.bottom, Spacing[2]) + Spacing[2] },
      ]}
      pointerEvents="box-none"
    >
      <View style={dockStyles.dock}>
          {state.routes.map((route: any, index: number) => {
            const tab = tabs[index];
            const isActive = state.index === index;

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
                {tab ? (
                  isActive ? (
                    <View style={dockStyles.activeCircle}>
                      <Ionicons name={tab.icon} size={24} color={Colors.onPrimary} />
                    </View>
                  ) : (
                    <>
                      <Ionicons
                        name={tab.iconOutline}
                        size={24}
                        color={Colors.onSurfaceVariant}
                      />
                      <Typo
                        variant="labelSm"
                        style={{ color: Colors.onSurfaceVariant, marginTop: 2 }}
                      >
                        {tab.label}
                      </Typo>
                    </>
                  )
                ) : null}
              </TouchableOpacity>
            );
          })}
        </View>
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
  dock: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceContainerLowest,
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
  activeCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
