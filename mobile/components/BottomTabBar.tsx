import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {
  LayoutDashboard,
  Users,
  Car,
  Gavel,
  Banknote,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';

interface TabItem {
  label: string;
  icon: (color: string, size: number) => React.ReactNode;
  active?: boolean;
  route?: string;
}

const tabs: TabItem[] = [
  {
    label: 'Dashboard',
    icon: (color, size) => <LayoutDashboard size={size} color={color} />,
    route: '/dashboard',
  },
  {
    label: 'Kullanıcılar',
    icon: (color, size) => <Users size={size} color={color} />,
    route: '/users',
  },
  {
    label: 'Araçlar',
    icon: (color, size) => <Car size={size} color={color} />,
    route: '/vehicles',
  },
  {
    label: 'İhaleler',
    icon: (color, size) => <Gavel size={size} color={color} />,
    route: '/auctions',
  },
  {
    label: 'Finans',
    icon: (color, size) => <Banknote size={size} color={color} />,
    route: '/finance',
  },
];

import { useRouter, usePathname, Href } from 'expo-router';

export default function BottomTabBar() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();

  const handleTabPress = (route?: string) => {
    if (route) {
      router.replace(route as Href<string>);
    }
  };

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom || 8 }]}>
      {tabs.map((tab, index) => {
        const isActive = tab.route === pathname || (tab.route === '/' && pathname === '/index');
        const iconColor = isActive ? Colors.primary : Colors.textSecondary;
        const textColor = isActive ? Colors.primary : Colors.textSecondary;

        return (
          <TouchableOpacity
            key={index}
            style={styles.tab}
            activeOpacity={0.7}
            onPress={() => handleTabPress(tab.route)}
          >
            <View
              style={[
                styles.iconWrapper,
                isActive && styles.activeIconWrapper,
              ]}
            >
              {tab.icon(iconColor, 20)}
            </View>
            <Text
              style={[
                styles.tabLabel,
                { color: textColor },
                isActive && styles.activeLabel,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 6,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  iconWrapper: {
    width: 40,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    marginBottom: 2,
  },
  activeIconWrapper: {
    backgroundColor: Colors.primaryBg,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  activeLabel: {
    fontWeight: '700',
  },
});
