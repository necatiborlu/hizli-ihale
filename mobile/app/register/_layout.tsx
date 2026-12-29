import React from 'react';
import { Stack, useRouter } from 'expo-router';
import { TouchableOpacity, View, Text } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function RegisterLayout() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const CustomHeader = ({ title, bgColor = 'white', textColor = '#000' }: { title: string, bgColor?: string, textColor?: string }) => (
    <View 
      className="flex-row items-center px-4 pb-4 border-b border-gray-100" 
      style={{ backgroundColor: bgColor, paddingTop: insets.top + 15 }}
    >
      <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2 mr-2">
        <ArrowLeft size={24} color={textColor} />
      </TouchableOpacity>
      <Text className="text-lg font-bold flex-1 text-center mr-8" style={{ color: textColor }}>
        {title}
      </Text>
    </View>
  );

  const LogoHeader = () => (
    <View 
      className="flex-row items-center px-4 pb-4 border-b border-gray-100 bg-[#f8f9fb]"
      style={{ paddingTop: insets.top + 15 }}
    >
      <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2 mr-2">
        <ArrowLeft size={24} color="#4b5563" />
      </TouchableOpacity>
      <View className="flex-1 items-center mr-8 flex-row justify-center">
        <Text className="text-2xl font-extrabold text-[#1c64f2] tracking-tighter">Hızlı</Text>
        <Text className="text-2xl font-extrabold text-[#0a1628] tracking-tight"> ihale</Text>
      </View>
    </View>
  );

  return (
    <Stack>
      <Stack.Screen 
        name="corporate" 
        options={{ 
          header: () => <LogoHeader /> 
        }} 
      />
      <Stack.Screen 
        name="representative" 
        options={{ 
          header: () => <CustomHeader title="FİRMA TEMSİLCİ BİLGİLERİ" bgColor="#0047b3" textColor="#ffffff" /> 
        }} 
      />
      <Stack.Screen 
        name="documents" 
        options={{ 
          header: () => <CustomHeader title="BELGELER" bgColor="#ffffff" textColor="#0a1628" /> 
        }} 
      />
    </Stack>
  );
}
