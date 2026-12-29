import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import NotificationModal from '../../components/user/NotificationModal';
import { 
  User, 
  Settings, 
  Bell, 
  Megaphone, 
  Tag, 
  ChevronRight, 
  LogOut,
  LucideIcon 
} from 'lucide-react-native';

interface MenuItemProps {
  icon: LucideIcon | React.ElementType;
  title: string;
  subtitle: string;
  onPress?: () => void;
  showBorder?: boolean;
}

const ProfileMenuItem = ({ icon: Icon, title, subtitle, onPress, showBorder = true }: MenuItemProps) => (
  <TouchableOpacity 
    className={`flex-row items-center py-5 ${showBorder ? 'border-b border-gray-100' : ''}`}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View className="mr-4">
      <Icon size={24} color="#1c64f2" />
    </View>
    <View className="flex-1">
      <Text className="text-[16px] font-bold text-[#0a1628] mb-1">{title}</Text>
      <Text className="text-[13px] text-gray-500">{subtitle}</Text>
    </View>
    <ChevronRight size={20} color="#0a1628" />
  </TouchableOpacity>
);

export default function ProfileScreen() {
  const router = useRouter();
  const [notificationModalVisible, setNotificationModalVisible] = React.useState(false);

  return (
    <SafeAreaView className="flex-1 bg-[#f8f9fb]">
      <StatusBar style="dark" />
      
      {/* Header */}
      <View className="px-6 pt-2 pb-6 flex-row items-center justify-center">
        <Text className="text-xl font-bold text-[#1c64f2]">Profilim</Text>
      </View>

      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
        
        {/* User Info Card */}
        <View className="flex-row items-center justify-between py-2 mb-6">
          <View className="flex-row items-center flex-1">
            <View className="w-[72px] h-[72px] bg-[#dbeafe] rounded-lg items-center justify-center mr-4">
              <User size={36} color="#6b7280" />
            </View>
            <View className="flex-1">
              <Text className="text-[18px] font-bold text-[#0a1628] mb-1">Görünen Kullanıcı Adı</Text>
              <Text className="text-[14px] text-gray-500">Firma İsmi</Text>
            </View>
          </View>
          <TouchableOpacity className="p-2" activeOpacity={0.7}>
            <Settings size={28} color="#0a1628" />
          </TouchableOpacity>
        </View>

        {/* Separator Line */}
        <View className="h-[1px] bg-blue-50 mb-2 -mx-4" />

        {/* Menu Items */}
        <View className="px-2">
          <ProfileMenuItem 
            icon={Bell}
            title="Bildirimleri Yönet"
            subtitle="Bildirimlerinizi açın veya durdurun"
            onPress={() => router.push({ pathname: '/user/manage-notifications', params: { from: 'profile' } })}
          />
          <ProfileMenuItem 
            icon={Megaphone}
            title="Bildirim Al"
            subtitle="Bildirim uyarıları görün ve oluşturun"
            onPress={() => setNotificationModalVisible(true)}
          />
          <ProfileMenuItem 
            icon={Tag}
            title="Satın Aldığım Araçlar"
            subtitle="Satın aldığınız araçları görüntüleyin"
            onPress={() => router.push({ pathname: '/user/bids', params: { tab: 'purchases', from: 'profile' } })}
          />
        </View>

      </ScrollView>

      {/* Logout Button */}
      <View className="px-4 pb-6 pt-4">
        <TouchableOpacity 
          className="w-full bg-[#fee2e2] rounded-2xl py-4 flex-row items-center justify-center"
          activeOpacity={0.8}
          onPress={() => router.replace('/')}
        >
          <LogOut size={20} color="#dc2626" />
          <Text className="text-[#dc2626] font-bold text-base ml-2">Çıkış Yap</Text>
        </TouchableOpacity>
      </View>

      {/* Notification Modal */}
      <NotificationModal 
        visible={notificationModalVisible}
        onClose={() => setNotificationModalVisible(false)}
      />

    </SafeAreaView>
  );
}
