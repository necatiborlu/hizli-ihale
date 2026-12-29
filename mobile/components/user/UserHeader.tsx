import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Bell, ArrowUpDown } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function UserHeader({ onSortPress, onNotificationPress }: { onSortPress?: () => void, onNotificationPress?: () => void }) {
  const insets = useSafeAreaInsets();

  return (
    <View 
      className="bg-[#1c64f2] rounded-b-[32px] px-5 pb-6"
      style={{ paddingTop: insets.top + 10 }}
    >
      {/* Top Row: Logo & Notification */}
      <View className="flex-row justify-between items-center mb-6">
        <View className="flex-row items-center">
          <Text className="text-2xl font-extrabold text-[#93c5fd] tracking-tighter">Hızlı</Text>
          <Text className="text-2xl font-extrabold text-white tracking-tight"> ihale</Text>
        </View>
        <TouchableOpacity>
          <Bell size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>

      {/* Bottom Row: Action Buttons */}
      <View className="flex-row gap-4">
        {/* Sırala Button */}
        <TouchableOpacity 
          className="flex-1 bg-white rounded-xl flex-row items-center justify-center py-3"
          onPress={onSortPress}
        >
          <ArrowUpDown size={18} color="#1c64f2" />
          <Text className="text-[#1c64f2] font-bold ml-2 text-sm">Sırala</Text>
        </TouchableOpacity>

        {/* Bildirim Al Button */}
        <TouchableOpacity 
          className="flex-1 bg-white rounded-xl flex-row items-center justify-center py-3"
          onPress={onNotificationPress}
        >
          <Bell size={18} color="#1c64f2" />
          <Text className="text-[#1c64f2] font-bold ml-2 text-sm">Bildirim Al</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
