import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { User, Mail, Phone, ArrowRight } from 'lucide-react-native';
import { useRegisterStore } from '../../store/useRegisterStore';
import { formatPhoneNumber } from '../../utils/formatters';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { representativeSchema, RepresentativeFormValues } from '../../validation';

export default function RepresentativeScreen() {
  const router = useRouter();
  const state = useRegisterStore();
  const insets = useSafeAreaInsets();

  const { control, handleSubmit, formState: { errors } } = useForm<RepresentativeFormValues>({
    resolver: yupResolver(representativeSchema as any),
    defaultValues: {
      temsilciAdSoyad: state.temsilciAdSoyad || '',
      temsilciEposta: state.temsilciEposta || '',
      temsilciTelefon: state.temsilciTelefon || ''
    }
  });

  const onSubmit = (data: RepresentativeFormValues) => {
    state.setField('temsilciAdSoyad', data.temsilciAdSoyad);
    if (data.temsilciEposta) state.setField('temsilciEposta', data.temsilciEposta);
    state.setField('temsilciTelefon', data.temsilciTelefon);
    router.push('/register/documents');
  };

  return (
    <SafeAreaView className="flex-1 bg-[#f8f9fb]">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
          
          {/* Form Container */}
          <View className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm mt-4">
            
            <Text className="text-[15px] text-[#4b5563] leading-6 mb-8">
              Lütfen firma yetkilisinin iletişim bilgilerini eksiksiz doldurunuz.
            </Text>

            {/* Ad Soyad */}
            <Controller
              control={control}
              name="temsilciAdSoyad"
              render={({ field: { onChange, onBlur, value } }) => (
                <View className="mb-5">
                  <Text className="text-xs font-bold text-[#0a1628] mb-1.5 ml-1">Ad Soyad <Text className="text-red-500">*</Text></Text>
                  <View className={`flex-row items-center bg-white border ${errors.temsilciAdSoyad ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 h-[52px] focus:border-[#1c64f2]`}>
                    <User size={18} color={errors.temsilciAdSoyad ? '#ef4444' : '#6b7280'} />
                    <TextInput 
                      className="flex-1 ml-3 text-base text-gray-900 h-full"
                      placeholder="Temsilcinin tam adı"
                      placeholderTextColor="#9ca3af"
                      value={value}
                      onBlur={onBlur}
                      onChangeText={onChange}
                    />
                  </View>
                  {errors.temsilciAdSoyad && <Text className="text-red-500 text-xs mt-1.5 ml-1">{errors.temsilciAdSoyad.message}</Text>}
                </View>
              )}
            />

            {/* E-posta */}
            <Controller
              control={control}
              name="temsilciEposta"
              render={({ field: { onChange, onBlur, value } }) => (
                <View className="mb-5">
                  <Text className="text-xs font-bold text-[#0a1628] mb-1.5 ml-1">E-posta</Text>
                  <View className={`flex-row items-center bg-white border ${errors.temsilciEposta ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 h-[52px] focus:border-[#1c64f2]`}>
                    <Mail size={18} color={errors.temsilciEposta ? '#ef4444' : '#6b7280'} />
                    <TextInput 
                      className="flex-1 ml-3 text-base text-gray-900 h-full"
                      placeholder="ornek@firma.com"
                      placeholderTextColor="#9ca3af"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      value={value}
                      onBlur={onBlur}
                      onChangeText={onChange}
                    />
                  </View>
                  {errors.temsilciEposta && <Text className="text-red-500 text-xs mt-1.5 ml-1">{errors.temsilciEposta.message}</Text>}
                </View>
              )}
            />

            {/* Telefon */}
            <Controller
              control={control}
              name="temsilciTelefon"
              render={({ field: { onChange, onBlur, value } }) => (
                <View className="mb-2">
                  <Text className="text-xs font-bold text-[#0a1628] mb-1.5 ml-1">Telefon <Text className="text-red-500">*</Text></Text>
                  <View className={`flex-row items-center bg-white border ${errors.temsilciTelefon ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 h-[52px] focus:border-[#1c64f2]`}>
                    <Phone size={18} color={errors.temsilciTelefon ? '#ef4444' : '#6b7280'} />
                    <TextInput 
                      className="flex-1 ml-3 text-base text-gray-900 h-full"
                      placeholder="+90 (5XX) XXX XX XX"
                      placeholderTextColor="#9ca3af"
                      keyboardType="phone-pad"
                      value={value}
                      onBlur={onBlur}
                      onChangeText={(t) => onChange(formatPhoneNumber(t))}
                    />
                  </View>
                  {errors.temsilciTelefon && <Text className="text-red-500 text-xs mt-1.5 ml-1">{errors.temsilciTelefon.message}</Text>}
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
          <Text className="text-white font-bold text-lg mr-2">Devam Et</Text>
          <ArrowRight size={20} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
