import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert
} from 'react-native';
import { ArrowLeft, Save } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import VehicleDetailsTab from '../components/auction/VehicleDetailsTab';
import DamageDetailsTab from '../components/auction/DamageDetailsTab';
import AuctionSettingsTab from '../components/auction/AuctionSettingsTab';

import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { addVehicleSchema } from '../validation';

export default function EditVehicle() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [activeTab, setActiveTab] = useState<'vehicle' | 'damage' | 'settings'>('vehicle');
  
  const methods = useForm({
    resolver: yupResolver(addVehicleSchema as any),
    defaultValues: {
      vehicle: {},
      damage: {},
      auction: {}
    }
  });

  // Simulate loading data based on ID
  useEffect(() => {
    if (id) {
      // In a real app, fetch data from API here. 
      // For now, we mock filling the form so the tabs show data.
      methods.reset({
        vehicle: {
          plaka: '34ABC123',
          marka: 'BMW',
          model: '520i M Sport',
          donanim: 'M Sport Yarı Deri',
          yil: '2023',
          kasa: 'Sedan',
          yakit: 'Benzin',
          sanziman: 'Otomatik',
          renk: 'Safir Siyah',
          sase: 'WBAXX123456789',
          images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80']
        },
        auction: {
          baslangicFiyati: '3250000',
          hemenAlFiyati: '3450000',
          artisMiktari: '10.000 ₺',
          baslangicTarihi: '12/11/2023',
          baslangicSaati: '10:00',
          bitisTarihi: '15/11/2023',
          bitisSaati: '15:00'
        },
        damage: {
          damagesMap: {
            sagOnCamurluk: 'boyali',
            arkaTampon: 'lokal_boyali'
          },
          muayeneBitis: '15/06/2025',
          hasarTuru: 'ERP-Çarpışma',
          tamirTutari: '12500'
        }
      });
    }
  }, [id]);

  const handleSaveChanges = (data: any) => {
    Alert.alert(
      "Başarılı",
      "Araç bilgileri ve ihale ayarları başarıyla güncellendi.",
      [
        { text: "Tamam", onPress: () => router.back() }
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
                    <Text className="text-[#0a1628] font-bold text-xl">Araç Bilgilerini Düzenle</Text>
                    <Text className="text-gray-500 text-xs mt-0.5">#{id} numaralı aracı ve ihale detaylarını güncelleyin.</Text>
                  </View>
                </View>
              </View>
              
              {/* Action Buttons */}
              <View className="flex-row items-center gap-3 px-4 pb-4">
                <TouchableOpacity className="flex-1 bg-[#0a1628] rounded-lg py-2.5 items-center flex-row justify-center gap-2" onPress={methods.handleSubmit(handleSaveChanges)} activeOpacity={0.7}>
                  <Save size={16} color="#ffffff" />
                  <Text className="text-white font-medium">Değişiklikleri Kaydet</Text>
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
