import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,

  Alert
} from 'react-native';
import { ArrowLeft, User, Building2, Key, Save, Lock } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RHFFormInput, SectionTitle, ImagePickerBox } from '../components/auction/UIComponents';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { userDetailsSchema } from '../validation';

export default function UserDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const methods = useForm({
    resolver: yupResolver(userDetailsSchema as any),
    defaultValues: {
      isimSoyisim: '',
      firmaAdi: '',
      vergiNo: '',
      telefon: '',
      eposta: '',
      adres: '',
      yetkiBelgeNo: '',
      vergiLevhasi: ['https://images.unsplash.com/photo-1588702545922-e73711311029?w=300&q=80']
    }
  });

  React.useEffect(() => {
    if (id === '1') {
      methods.reset({ isimSoyisim: 'Ahmet Özkan', firmaAdi: 'Özkan Otomotiv Ltd. Şti.', vergiNo: '6520348911', telefon: '+90 555 000 00 00', eposta: 'ahmet@example.com', adres: 'İstanbul / Kadıköy', yetkiBelgeNo: 'YB-34-123456', vergiLevhasi: [] });
    } else if (id === '2') {
      methods.reset({ isimSoyisim: 'Mehmet Güneş', firmaAdi: 'Güneş Galeri A.Ş.', vergiNo: '1229003456', telefon: '+90 555 000 00 00', eposta: 'info@example.com', adres: 'Ankara / Çankaya', yetkiBelgeNo: 'YB-06-789012', vergiLevhasi: [] });
    } else if (id === '3') {
      methods.reset({ isimSoyisim: 'Caner Ege', firmaAdi: 'Ege Motors', vergiNo: '9988112233', telefon: '+90 555 000 00 00', eposta: 'caner@example.com', adres: 'İzmir / Bornova', yetkiBelgeNo: 'YB-35-345678', vergiLevhasi: [] });
    } else if (id === '4') {
      methods.reset({ isimSoyisim: 'Ali Yıldız', firmaAdi: 'Yıldız Premium Cars', vergiNo: '4455667788', telefon: '+90 555 000 00 00', eposta: 'yildiz@example.com', adres: 'Bursa / Nilüfer', yetkiBelgeNo: 'YB-16-901234', vergiLevhasi: [] });
    } else {
      methods.reset({ isimSoyisim: 'Ahmet Özkan', firmaAdi: 'Özkan Otomotiv Ltd. Şti.', vergiNo: '6520348911', telefon: '+90 555 000 00 00', eposta: 'ahmet@example.com', adres: 'İstanbul / Kadıköy', yetkiBelgeNo: 'YB-34-123456', vergiLevhasi: [] });
    }
  }, [id]);

  const eposta = methods.watch('eposta');
  const vergiLevhasi = methods.watch('vergiLevhasi') || [];

  const handlePasswordReset = () => {
    Alert.alert(
      "Şifre Sıfırlama",
      `${eposta} adresine şifre sıfırlama bağlantısı gönderilecek. Onaylıyor musunuz?`,
      [
        { text: "İptal", style: "cancel" },
        { 
          text: "Gönder", 
          onPress: () => Alert.alert("Başarılı", "Şifre sıfırlama e-postası gönderildi.")
        }
      ]
    );
  };

  const onSubmit = (data: any) => {
    Alert.alert("Başarılı", "Bayi bilgileri başarıyla güncellendi.", [
      { text: "Tamam", onPress: () => router.back() }
    ]);
  };

  return (
    <FormProvider {...methods}>
      <SafeAreaView className="bg-[#f8f9fb] flex-1">
      {/* Header */}
      <View className="bg-white border-b border-gray-200">
        <View className="flex-row items-center p-4">
          <TouchableOpacity 
            onPress={() => router.back()} 
            className="p-2 -ml-2 mr-2"
          >
            <ArrowLeft size={24} color="#0a1628" />
          </TouchableOpacity>
          <View>
            <Text className="text-[#0a1628] font-bold text-xl">Bayi Profil Detayı</Text>
            <Text className="text-gray-500 text-xs mt-0.5">#{id || '1'} numaralı bayinin bilgilerini düzenleyin</Text>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        
        {/* Temel İletişim Bilgileri */}
        <View className="bg-white rounded-2xl p-5 mb-6 border border-gray-100 shadow-sm">
          <SectionTitle title="Temel ve İletişim Bilgileri" icon={User} />
          
          <RHFFormInput 
            name="isimSoyisim"
            label="İsim Soyisim (Yetkili)" 
          />
          <RHFFormInput 
            name="firmaAdi"
            label="Firma Adı" 
          />
          
          <View className="flex-row gap-4 mt-2">
            <View className="flex-1">
              <RHFFormInput 
                name="telefon"
                label="Telefon Numarası" 
                keyboardType="phone-pad"
              />
            </View>
            <View className="flex-1">
              <RHFFormInput 
                name="eposta"
                label="E-Posta Adresi" 
                keyboardType="email-address"
              />
            </View>
          </View>

          <RHFFormInput 
            name="adres"
            label="Açık Adres" 
            multiline
            numberOfLines={2}
          />
        </View>

        {/* Resmi Evraklar & Şirket Bilgileri */}
        <View className="bg-white rounded-2xl p-5 mb-6 border border-gray-100 shadow-sm">
          <SectionTitle title="Resmi Evraklar" icon={Building2} />
          
          <View className="flex-row gap-4">
            <View className="flex-1">
              <RHFFormInput 
                name="vergiNo"
                label="Vergi Numarası" 
                keyboardType="numeric"
              />
            </View>
            <View className="flex-1">
              <RHFFormInput 
                name="yetkiBelgeNo"
                label="Yetki Belge Numarası" 
              />
            </View>
          </View>

          <View className="mt-4">
            <ImagePickerBox 
              title="Vergi Levhası"
              subtitle="Yüklenen vergi levhasını görüntüleyin veya güncelleyin"
              images={vergiLevhasi}
              onAddImages={(uris) => methods.setValue('vergiLevhasi', [...vergiLevhasi, ...uris], { shouldValidate: true })}
              onRemoveImage={(idx) => {
                const newImages = vergiLevhasi.filter((_: string, i: number) => i !== idx);
                methods.setValue('vergiLevhasi', newImages, { shouldValidate: true });
              }}
            />
          </View>
        </View>

        {/* Güvenlik & Aksiyonlar */}
        <View className="bg-white rounded-2xl p-5 mb-8 border border-gray-100 shadow-sm">
          <SectionTitle title="Güvenlik İşlemleri" icon={Lock} />
          
          <Text className="text-sm text-gray-500 mb-4">
            Eğer bayi şifresini unuttuysa veya güvenlik sebebiyle sıfırlanması gerekiyorsa, aşağıdaki butonu kullanarak şifre sıfırlama e-postası gönderebilirsiniz.
          </Text>

          <TouchableOpacity 
            className="flex-row items-center justify-center gap-2 bg-red-50 border border-red-200 p-3.5 rounded-xl"
            onPress={handlePasswordReset}
          >
            <Key size={18} color="#ef4444" />
            <Text className="text-red-600 font-bold text-sm">Bayi Şifresini Sıfırla</Text>
          </TouchableOpacity>
        </View>

        <View className="h-24" />
      </ScrollView>

      {/* Floating Save Button */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 pb-8">
        <TouchableOpacity 
          className="bg-[#0a1628] p-4 rounded-xl flex-row items-center justify-center gap-2"
          onPress={methods.handleSubmit(onSubmit)}
          activeOpacity={0.8}
        >
          <Save size={20} color="#ffffff" />
          <Text className="text-white font-bold text-base">Değişiklikleri Kaydet</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  </FormProvider>
  );
}
