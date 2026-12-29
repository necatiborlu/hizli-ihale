import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ChevronLeft } from 'lucide-react-native';

export default function ManageNotificationsScreen() {
  const router = useRouter();
  const { from } = useLocalSearchParams();

  const handleBack = () => {
    if (from === 'profile') {
      router.replace('/user/profile');
    } else {
      router.back();
    }
  };

  // Notification states
  const [bidExceeded, setBidExceeded] = useState(true);
  const [favoriteVehicles, setFavoriteVehicles] = useState(true);
  const [notificationAlerts, setNotificationAlerts] = useState(true);
  const [bidEndingAlarm, setBidEndingAlarm] = useState(true);

  // Helper component for a switch item
  const NotificationItem = ({ 
    title, 
    subtitle, 
    value, 
    onValueChange 
  }: { 
    title: string; 
    subtitle: string; 
    value: boolean; 
    onValueChange: (val: boolean) => void;
  }) => (
    <View className="bg-[#f4f6f9] rounded-2xl p-5 mb-4 flex-row items-center justify-between">
      <View className="flex-1 mr-4">
        <Text className="text-[16px] font-bold text-[#0a1628] mb-1">{title}</Text>
        <Text className="text-[13px] text-gray-500 leading-5">{subtitle}</Text>
      </View>
      <Switch 
        value={value} 
        onValueChange={onValueChange} 
        trackColor={{ false: "#e5e7eb", true: "#1c64f2" }}
        thumbColor="#ffffff"
        ios_backgroundColor="#e5e7eb"
        style={{ transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }] }}
      />
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-[#f8f9fb]">
      <StatusBar style="dark" />
      <View className="px-4 pt-2 pb-4 flex-row items-center justify-between border-b border-gray-100 bg-white">
        <TouchableOpacity 
          className="w-10 h-10 items-center justify-center -ml-2"
          onPress={handleBack}
        >
          <ChevronLeft size={24} color="#0a1628" />
        </TouchableOpacity>
        <Text className="text-[18px] font-bold text-[#0a1628]">Bildirimleri yönet</Text>
        <View className="w-10" />
      </View>
      <ScrollView className="flex-1 px-5 pt-6" showsVerticalScrollIndicator={false}>
        
        {/* Info Text */}
        <Text className="text-[15px] text-[#4b5563] leading-6 mb-8 px-1 text-justify">
          Uygulamadan nasıl bildirim alacağınızı yönetin. Belirli bildirim türlerini etkinleştirmek veya devre dışı bırakmak için anahtar düğmelerini kullanın.
        </Text>

        {/* White Card Container */}
        <View className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-50 mb-10">
          
          <NotificationItem 
            title="Teklif Aşıldı"
            subtitle="Birisi teklifinizi geçtiğinde uyarı alın."
            value={bidExceeded}
            onValueChange={setBidExceeded}
          />
          
          <NotificationItem 
            title="Favori Araçlar"
            subtitle="Favori araçlarınızla ilgili güncellemeler olduğunda bildirim alın."
            value={favoriteVehicles}
            onValueChange={setFavoriteVehicles}
          />

          <NotificationItem 
            title="Bildirimli Uyarılar"
            subtitle="Oluşturduğunuz filtrelere göre bildirim alın."
            value={notificationAlerts}
            onValueChange={setNotificationAlerts}
          />

          <NotificationItem 
            title="Teklif Bitiş Alarmı"
            subtitle="Teklif verme süreci bitmeden son 3 dakika içinde hatırlatma alın."
            value={bidEndingAlarm}
            onValueChange={setBidEndingAlarm}
          />

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
