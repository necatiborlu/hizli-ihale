import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,

  Keyboard,
  TouchableWithoutFeedback,
  Alert
} from 'react-native';
import { ArrowLeft, Save, Play } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import VehicleDetailsTab from '../components/auction/VehicleDetailsTab';
import DamageDetailsTab from '../components/auction/DamageDetailsTab';
import AuctionSettingsTab from '../components/auction/AuctionSettingsTab';

import { useDraftStore } from '../store/useDraftStore';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { addVehicleSchema } from '../validation';


export default function AddVehicle() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'vehicle' | 'damage' | 'settings'>('vehicle');
  const addDraft = useDraftStore(state => state.addDraft);

  const methods = useForm({
    resolver: yupResolver(addVehicleSchema as any),
    defaultValues: {
      vehicle: {},
      damage: {},
      auction: {}
    }
  });

  const onSubmit = (data: any) => {
    Alert.alert(
      "Başarılı",
      "İhale başarıyla başlatıldı.",
      [{ text: "Tamam", onPress: () => router.push('/drafts') }]
    );
  };

  const handleSaveDraft = () => {
    const values = methods.getValues();
    const vehicle: any = values.vehicle || {};
    const auction: any = values.auction || {};

    // Save current form state to Draft store
    addDraft({
      brand: vehicle.marka || 'Belirtilmedi',
      model: vehicle.model || 'Araç Modeli',
      year: vehicle.yil || '-',
      price: auction.baslangicFiyati ? `${auction.baslangicFiyati} ₺` : 'Fiyat Yok',
      image: vehicle.images && vehicle.images.length > 0 ? vehicle.images[0] : 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=200&q=80'
    });

    Alert.alert(
      "Başarılı",
      "İhale bilgileri taslak olarak kaydedildi.",
      [
        { text: "Tamam", onPress: () => router.push('/drafts') }
      ]
    );
  };

  return (
    <SafeAreaView className="bg-[#f8f9fb] flex-1">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <FormProvider {...methods}>
          <View className="flex-1">
            {/* Header */}
              <View className="bg-white border-b border-border">
              <View className="flex-row items-center justify-between p-4">
                <View className="flex-row items-center">
                  <TouchableOpacity 
                    onPress={() => router.back()} 
                    className="p-2 -ml-2 mr-2"
                    activeOpacity={0.7}
                  >
                    <ArrowLeft size={24} color="#003366" />
                  </TouchableOpacity>
                  <View>
                    <Text className="text-[#0a1628] font-bold text-xl">Yeni İhale Kurulumu</Text>
                    <Text className="text-gray-500 text-xs mt-0.5">Lütfen ihaleye çıkarılacak araç ve kuralları belirleyin.</Text>
                  </View>
                </View>
              </View>
              
              {/* Action Buttons */}
              <View className="flex-row items-center gap-3 px-4 pb-4">
                <TouchableOpacity 
                  className="flex-1 border border-gray-300 rounded-lg py-2.5 items-center bg-white flex-row justify-center gap-2"
                  onPress={handleSaveDraft}
                  activeOpacity={0.7}
                >
                  <Save size={16} color="#4b5563" />
                  <Text className="text-gray-700 font-medium">Taslak Olarak Kaydet</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  className="flex-1 bg-[#003366] rounded-lg py-2.5 items-center flex-row justify-center gap-2" 
                  activeOpacity={0.7}
                  onPress={methods.handleSubmit(onSubmit)}
                >
                  <Play size={16} color="#ffffff" />
                  <Text className="text-white font-medium">İhaleyi Başlat</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Custom Tab Bar */}
            <View className="bg-white border-b border-gray-200">
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="px-4" keyboardShouldPersistTaps="handled">
                <TouchableOpacity 
                  className={`py-3 mr-6 border-b-2 ${activeTab === 'vehicle' ? 'border-[#003366]' : 'border-transparent'}`}
                  onPress={() => setActiveTab('vehicle')}
                >
                  <Text className={`font-medium ${activeTab === 'vehicle' ? 'text-[#003366]' : 'text-gray-500'}`}>
                    Araç Detayı
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  className={`py-3 mr-6 border-b-2 ${activeTab === 'damage' ? 'border-[#003366]' : 'border-transparent'}`}
                  onPress={() => setActiveTab('damage')}
                >
                  <Text className={`font-medium ${activeTab === 'damage' ? 'text-[#003366]' : 'text-gray-500'}`}>
                    Hasar Detay ve Ekspertiz
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  className={`py-3 border-b-2 ${activeTab === 'settings' ? 'border-[#003366]' : 'border-transparent'}`}
                  onPress={() => setActiveTab('settings')}
                >
                  <Text className={`font-medium ${activeTab === 'settings' ? 'text-[#003366]' : 'text-gray-500'}`}>
                    İhale Ayarları
                  </Text>
                </TouchableOpacity>
              </ScrollView>
            </View>

            {/* Tab Content */}
            <ScrollView
              className="flex-1 p-4"
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {/* Wrapping Tab content inside a View that can be tapped to dismiss */}
              <View>
                {activeTab === 'vehicle' && <VehicleDetailsTab />}
                  {activeTab === 'damage' && <DamageDetailsTab />}
                  {activeTab === 'settings' && <AuctionSettingsTab />}
                <View className="h-8" />
              </View>
            </ScrollView>
          </View>
        </FormProvider>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
