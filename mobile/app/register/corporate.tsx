import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Store, Hash, Landmark, Badge, FileBadge, Info, ArrowRight } from 'lucide-react-native';
import { useRegisterStore } from '../../store/useRegisterStore';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { corporateSchema, CorporateFormValues } from '../../validation/corporate.schema';

export default function CorporateScreen() {
  const router = useRouter();
  const state = useRegisterStore();
  const insets = useSafeAreaInsets();

  const { control, handleSubmit, formState: { errors } } = useForm<CorporateFormValues>({
    resolver: yupResolver(corporateSchema as any),
    defaultValues: {
      firmaAdi: state.firmaAdi || '',
      vergiNumarasi: state.vergiNumarasi || '',
      vergiDairesi: state.vergiDairesi || '',
      yetkiBelgeNo: state.yetkiBelgeNo || '',
      yetkiBelgeAdi: state.yetkiBelgeAdi || ''
    }
  });

  const onSubmit = (data: CorporateFormValues) => {
    state.setField('firmaAdi', data.firmaAdi);
    state.setField('vergiNumarasi', data.vergiNumarasi);
    state.setField('vergiDairesi', data.vergiDairesi);
    state.setField('yetkiBelgeNo', data.yetkiBelgeNo);
    state.setField('yetkiBelgeAdi', data.yetkiBelgeAdi);
    router.push('/register/representative');
  };

  return (
    <SafeAreaView className="flex-1 bg-[#f8f9fb]">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
          
          {/* Title Area */}
          <View className="items-center mb-8 mt-2">
            <Text className="text-[28px] font-extrabold text-[#0a1628] text-center leading-9">Kurumsal Profil{'\n'}Bilgileri</Text>
            <Text className="text-sm text-gray-500 text-center mt-3 px-4">
              Aşağıdaki alanları doldurarak kurumsal üyelik başvurusu yapın.
            </Text>
          </View>

          {/* Form Container */}
          <View className="bg-white rounded-2xl border-2 border-t-[#1c64f2] border-x-gray-200 border-b-gray-200 p-5 shadow-sm">
            
            {/* Firma Adı */}
            <Controller
              control={control}
              name="firmaAdi"
              render={({ field: { onChange, onBlur, value } }) => (
                <View className="mb-5">
                  <Text className="text-xs font-bold text-[#0a1628] mb-1.5 ml-1">Firma Adı <Text className="text-red-500">*</Text></Text>
                  <View className={`flex-row items-center bg-white border ${errors.firmaAdi ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 h-[52px] focus:border-[#1c64f2]`}>
                    <Store size={18} color={errors.firmaAdi ? '#ef4444' : '#6b7280'} />
                    <TextInput 
                      className="flex-1 ml-3 text-base text-gray-900 h-full"
                      placeholder="Ticari ünvanınızı giriniz"
                      placeholderTextColor="#9ca3af"
                      value={value}
                      onBlur={onBlur}
                      onChangeText={onChange}
                    />
                  </View>
                  {errors.firmaAdi && <Text className="text-red-500 text-xs mt-1.5 ml-1">{errors.firmaAdi.message}</Text>}
                </View>
              )}
            />

            {/* Vergi Numarası */}
            <Controller
              control={control}
              name="vergiNumarasi"
              render={({ field: { onChange, onBlur, value } }) => (
                <View className="mb-5">
                  <Text className="text-xs font-bold text-[#0a1628] mb-1.5 ml-1">Vergi Numarası <Text className="text-red-500">*</Text></Text>
                  <View className={`flex-row items-center bg-white border ${errors.vergiNumarasi ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 h-[52px] focus:border-[#1c64f2]`}>
                    <Hash size={18} color={errors.vergiNumarasi ? '#ef4444' : '#6b7280'} />
                    <TextInput 
                      className="flex-1 ml-3 text-base text-gray-900 h-full"
                      placeholder="10 haneli VKN"
                      placeholderTextColor="#9ca3af"
                      keyboardType="numeric"
                      maxLength={10}
                      value={value}
                      onBlur={onBlur}
                      onChangeText={(t) => onChange(t.replace(/[^0-9]/g, ''))}
                    />
                  </View>
                  {errors.vergiNumarasi && <Text className="text-red-500 text-xs mt-1.5 ml-1">{errors.vergiNumarasi.message}</Text>}
                </View>
              )}
            />

            {/* Vergi Dairesi */}
            <Controller
              control={control}
              name="vergiDairesi"
              render={({ field: { onChange, onBlur, value } }) => (
                <View className="mb-5">
                  <Text className="text-xs font-bold text-[#0a1628] mb-1.5 ml-1">Vergi Dairesi <Text className="text-red-500">*</Text></Text>
                  <View className={`flex-row items-center bg-white border ${errors.vergiDairesi ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 h-[52px] focus:border-[#1c64f2]`}>
                    <Landmark size={18} color={errors.vergiDairesi ? '#ef4444' : '#6b7280'} />
                    <TextInput 
                      className="flex-1 ml-3 text-base text-gray-900 h-full"
                      placeholder="Bağlı olunan vergi dairesi"
                      placeholderTextColor="#9ca3af"
                      value={value}
                      onBlur={onBlur}
                      onChangeText={onChange}
                    />
                  </View>
                  {errors.vergiDairesi && <Text className="text-red-500 text-xs mt-1.5 ml-1">{errors.vergiDairesi.message}</Text>}
                </View>
              )}
            />

            {/* Yetki Belge No */}
            <Controller
              control={control}
              name="yetkiBelgeNo"
              render={({ field: { onChange, onBlur, value } }) => (
                <View className="mb-5">
                  <Text className="text-xs font-bold text-[#0a1628] mb-1.5 ml-1">Yetki Belge No <Text className="text-red-500">*</Text></Text>
                  <View className={`flex-row items-center bg-white border ${errors.yetkiBelgeNo ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 h-[52px] focus:border-[#1c64f2]`}>
                    <Badge size={18} color={errors.yetkiBelgeNo ? '#ef4444' : '#6b7280'} />
                    <TextInput 
                      className="flex-1 ml-3 text-base text-gray-900 h-full"
                      placeholder="Belge numarası"
                      placeholderTextColor="#9ca3af"
                      value={value}
                      onBlur={onBlur}
                      onChangeText={onChange}
                    />
                  </View>
                  {errors.yetkiBelgeNo && <Text className="text-red-500 text-xs mt-1.5 ml-1">{errors.yetkiBelgeNo.message}</Text>}
                </View>
              )}
            />

            {/* Yetki Belge Adı */}
            <Controller
              control={control}
              name="yetkiBelgeAdi"
              render={({ field: { onChange, onBlur, value } }) => (
                <View className="mb-6">
                  <Text className="text-xs font-bold text-[#0a1628] mb-1.5 ml-1">Yetki Belge Adı <Text className="text-red-500">*</Text></Text>
                  <View className={`flex-row items-center bg-white border ${errors.yetkiBelgeAdi ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 h-[52px] focus:border-[#1c64f2]`}>
                    <FileBadge size={18} color={errors.yetkiBelgeAdi ? '#ef4444' : '#6b7280'} />
                    <TextInput 
                      className="flex-1 ml-3 text-base text-gray-900 h-full"
                      placeholder="Örn: Emlak Yetki Belgesi"
                      placeholderTextColor="#9ca3af"
                      value={value}
                      onBlur={onBlur}
                      onChangeText={onChange}
                    />
                  </View>
                  {errors.yetkiBelgeAdi && <Text className="text-red-500 text-xs mt-1.5 ml-1">{errors.yetkiBelgeAdi.message}</Text>}
                </View>
              )}
            />

            {/* Info Box */}
            <View className="flex-row bg-[#eff6ff] rounded-xl p-4 border border-[#bfdbfe]">
              <Info size={20} color="#1d4ed8" style={{ marginTop: 2 }} />
              <Text className="flex-1 text-[#1e3a8a] text-[13px] ml-3 leading-5">
                Kurumsal üyelik başvurunuz onaylandıktan sonra yetki belgelerinizi profilinizden güncelleyebilirsiniz.
              </Text>
            </View>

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
          <Text className="text-white font-bold text-lg mr-2">Devam Et</Text>
          <ArrowRight size={20} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
