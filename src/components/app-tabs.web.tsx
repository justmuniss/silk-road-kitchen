import {
  TabList,
  TabSlot,
  TabTrigger,
  TabTriggerSlotProps,
  Tabs,
} from 'expo-router/ui';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> &
  Pick<ComponentProps<typeof Pressable>, 'ref'> & {
    label: string;
    symbol: string;
  };

function TabButton({ label, symbol, isFocused, ...props }: TabButtonProps) {
  return (
    <Pressable
      {...props}
      accessibilityRole="tab"
      accessibilityState={{ selected: isFocused }}
      style={({ pressed }) => [styles.tabButton, pressed && styles.pressed]}>
      <Text style={[styles.tabSymbol, isFocused && styles.activeText]}>{symbol}</Text>
      <Text style={[styles.tabLabel, isFocused && styles.activeText]}>{label}</Text>
    </Pressable>
  );
}

export default function AppTabs() {
  return (
    <Tabs>
      <View style={styles.content}>
        <TabSlot style={styles.slot} />
      </View>
      <TabList style={styles.tabList}>
        <TabTrigger name="home" href="/" asChild>
          <TabButton label="Home" symbol="⌂" />
        </TabTrigger>
        <TabTrigger name="menu" href="/menu" asChild>
          <TabButton label="Menu" symbol="✦" />
        </TabTrigger>
        <TabTrigger name="bookings" href="/bookings" asChild>
          <TabButton label="My Bookings" symbol="▦" />
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: '#102A28',
  },
  slot: {
    flex: 1,
  },
  tabList: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: '#102A28',
    borderTopWidth: 1,
    borderTopColor: '#284542',
  },
  tabButton: {
    flex: 1,
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  tabSymbol: {
    color: '#C9D2C8',
    fontSize: 19,
    lineHeight: 22,
  },
  tabLabel: {
    color: '#C9D2C8',
    fontSize: 12,
    fontWeight: '600',
  },
  activeText: {
    color: '#E3B76B',
  },
  pressed: {
    opacity: 0.7,
  },
});

