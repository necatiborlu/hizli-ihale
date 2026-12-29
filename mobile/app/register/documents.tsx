import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { UploadCloud, CloudUpload, ChevronDown, Save } from 'lucide-react-native';
import { useRegisterStore } from '../../store/useRegisterStore';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { documentsSchema, DocumentsFormValues } from '../../validation';

export default function DocumentsScreen() {
  const router = useRouter();
  const state = useRegisterStore();
  const insets = useSafeAreaInsets();

  const { control, handleSubmit, watch, formState: { errors } } = useForm<DocumentsFormValues>({
    resolver: yupResolver(documentsSchema as any),
    defaultValues: {
      yetkiBelgesiUri: state.yetkiBelgesiUri || '',
      vergiLevhasiUri: state.vergiLevhasiUri || '',
      il: state.il || '',
      ilce: state.ilce || '',
      detayliAdres: state.detayliAdres || ''
    }
  });

  const ilValue = watch('il');

  const onSubmit = (data: DocumentsFormValues) => {
    state.setField('yetkiBelgesiUri', data.yetkiBelgesiUri);
    state.setField('vergiLevhasiUri', data.vergiLevhasiUri);
    state.setField('il', data.il);
    state.setField('ilce', data.ilce);
    state.setField('detayliAdres', data.detayliAdres);

    // Here we would normally send the data to the backend.
    // Since we don't have a backend yet, we'll just simulate a success message and route to Login.
    Alert.alert(
      "Başarılı!", 
      "Kurumsal üyelik başvurunuz başarıyla alındı. Belgeleriniz incelendikten sonra hesabınız aktif edilecektir.",
      [{ text: "Tamam", onPress: () => {
        state.resetForm();
        router.replace('/');
      }}]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-[#f8f9fb]">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
          
          {/* Kurumsal Belgeler */}
          <View className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm mt-4 mb-6">
            <Text className="text-[18px] font-bold text-[#0a1628] mb-5">Kurumsal Belgeler</Text>

            {/* Yetki Belgesi */}
            <Controller
              control={control}
              name="yetkiBelgesiUri"
              render={({ field: { onChange, value } }) => (
                <View className="mb-6">
                  <Text className="text-xs font-bold text-[#4b5563] mb-2">Yetki Belgesi (PDF) <Text className="text-red-500">*</Text></Text>
                  <TouchableOpacity 
                    className={`border-2 border-dashed ${value ? 'border-green-500 bg-green-50' : (errors.yetkiBelgesiUri ? 'border-red-500 bg-red-50' : 'border-[#cbd5e1] bg-[#f8fafc]')} rounded-xl p-6 items-center justify-center`}
                    activeOpacity={0.7}
                    onPress={() => onChange('mock_yetki_belgesi.pdf')}
                  >
                    <View className={`w-12 h-12 rounded-full items-center justify-center mb-3 ${value ? 'bg-green-100' : (errors.yetkiBelgesiUri ? 'bg-red-100' : 'bg-[#eff6ff]')}`}>
                      <UploadCloud size={24} color={value ? '#22c55e' : (errors.yetkiBelgesiUri ? '#ef4444' : '#1c64f2')} />
                    </View>
                    <Text className={`text-[13px] mb-1 ${value ? 'text-green-700 font-bold' : (errors.yetkiBelgesiUri ? 'text-red-500' : 'text-gray-600')}`}>
                      {value ? 'Belge Yüklendi' : 'Dosya seçin veya sürükleyip bırakın'}
                    </Text>
                    {!value && <Text className="text-[11px] font-bold text-gray-400">Maks. 5MB</Text>}
                  </TouchableOpacity>
                  {errors.yetkiBelgesiUri && <Text className="text-red-500 text-xs mt-1.5 ml-1">{errors.yetkiBelgesiUri.message}</Text>}
                </View>
              )}
            />

            {/* Vergi Levhası */}
            <Controller
              control={control}
              name="vergiLevhasiUri"
              render={({ field: { onChange, value } }) => (
                <View>
                  <Text className="text-xs font-bold text-[#4b5563] mb-2">Vergi Levhası (PDF) <Text className="text-red-500">*</Text></Text>
                  <TouchableOpacity 
                    className={`border-2 border-dashed ${value ? 'border-green-500 bg-green-50' : (errors.vergiLevhasiUri ? 'border-red-500 bg-red-50' : 'border-[#cbd5e1] bg-[#f8fafc]')} rounded-xl p-6 items-center justify-center`}
                    activeOpacity={0.7}
                    onPress={() => onChange('mock_vergi_levhasi.pdf')}
                  >
                    <View className={`w-12 h-12 rounded-full items-center justify-center mb-3 ${value ? 'bg-green-100' : (errors.vergiLevhasiUri ? 'bg-red-100' : 'bg-[#eff6ff]')}`}>
                      <CloudUpload size={24} color={value ? '#22c55e' : (errors.vergiLevhasiUri ? '#ef4444' : '#1c64f2')} />
                    </View>
                    <Text className={`text-[13px] mb-1 ${value ? 'text-green-700 font-bold' : (errors.vergiLevhasiUri ? 'text-red-500' : 'text-gray-600')}`}>
                      {value ? 'Belge Yüklendi' : 'Dosya seçin veya sürükleyip bırakın'}
                    </Text>
                    {!value && <Text className="text-[11px] font-bold text-gray-400">Maks. 5MB</Text>}
                  </TouchableOpacity>
                  {errors.vergiLevhasiUri && <Text className="text-red-500 text-xs mt-1.5 ml-1">{errors.vergiLevhasiUri.message}</Text>}
                </View>
              )}
            />
          </View>

          {/* Adres Bilgileri */}
          <View className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <Text className="text-[18px] font-bold text-[#0a1628] mb-5">Adres Bilgileri</Text>

            {/* İl */}
            <Controller
              control={control}
              name="il"
              render={({ field: { onChange, value } }) => (
                <View className="mb-4">
                  <Text className="text-xs font-bold text-[#0a1628] mb-1.5 ml-1">İl <Text className="text-red-500">*</Text></Text>
                  <TouchableOpacity 
                    className={`flex-row items-center justify-between bg-white border ${errors.il ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 py-3.5 focus:border-[#1c64f2]`}
                    onPress={() => onChange('İstanbul')}
                  >
                    <Text className="text-base text-gray-900">{value || 'Seçiniz (İstanbul)'}</Text>
                    <ChevronDown size={18} color={errors.il ? '#ef4444' : '#6b7280'} />
                  </TouchableOpacity>
                  {errors.il && <Text className="text-red-500 text-xs mt-1.5 ml-1">{errors.il.message}</Text>}
                </View>
              )}
            />

            {/* İlçe */}
            <Controller
              control={control}
              name="ilce"
              render={({ field: { onChange, value } }) => (
                <View className="mb-4">
                  <Text className="text-xs font-bold text-[#0a1628] mb-1.5 ml-1">İlçe <Text className="text-red-500">*</Text></Text>
                  <TouchableOpacity 
                    className={`flex-row items-center justify-between bg-[#f3f4f6] border ${errors.ilce ? 'border-red-500' : 'border-gray-200'} rounded-xl px-4 py-3.5`}
                    onPress={() => { if(ilValue) onChange('Kadıköy') }}
                  >
                    <Text className="text-base text-gray-500">{value || 'Önce il seçiniz (Kadıköy)'}</Text>
                    <ChevronDown size={18} color={errors.ilce ? '#ef4444' : '#9ca3af'} />
                  </TouchableOpacity>
                  {errors.ilce && <Text className="text-red-500 text-xs mt-1.5 ml-1">{errors.ilce.message}</Text>}
                </View>
              )}
            />

            {/* Detaylı Adres */}
            <Controller
              control={control}
              name="detayliAdres"
              render={({ field: { onChange, onBlur, value } }) => (
                <View>
                  <Text className="text-xs font-bold text-[#0a1628] mb-1.5 ml-1">Detaylı Adres <Text className="text-red-500">*</Text></Text>
                  <TextInput 
                    className={`bg-white border ${errors.detayliAdres ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 py-3 text-base text-gray-900 focus:border-[#1c64f2]`}
                    placeholder="Mahalle, sokak, bina ve daire no..."
                    placeholderTextColor="#9ca3af"
                    multiline
                    numberOfLines={4}
                    style={{ height: 100, textAlignVertical: 'top' }}
                    value={value}
                    onBlur={onBlur}
                    onChangeText={onChange}
                  />
                  {errors.detayliAdres && <Text className="text-red-500 text-xs mt-1.5 ml-1">{errors.detayliAdres.message}</Text>}
                </View>
              )}
            />

          </View>

        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Sticky Button */}
      <View 
        className="absolute bottom-0 left-0 right-0 bg-[#f8f9fb] px-5 pt-5 border-t border-gray-200"
        style={{ paddingBottom: insets.bottom > 0 ? insets.bottom : 20 }}
      >
        <TouchableOpacity 
          className="bg-[#0047b3] py-4 rounded-xl flex-row items-center justify-center shadow-sm"
          activeOpacity={0.8}
          onPress={handleSubmit(onSubmit)}
        >
          <Save size={20} color="white" style={{ marginRight: 8 }} />
          <Text className="text-white font-bold text-lg mr-2">Kaydet</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
