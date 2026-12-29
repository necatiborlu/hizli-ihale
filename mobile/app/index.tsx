import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { User, Lock, EyeOff, Eye, Phone, Mail, Store, ArrowRight } from 'lucide-react-native';
import { useRegisterStore } from '../store/useRegisterStore';
import { formatPhoneNumber } from '../utils/formatters';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema, registerStep1Schema, LoginFormValues, RegisterStep1FormValues } from '../validation/auth.schema';
import AnimatedSplash from '../components/AnimatedSplash';
import { StatusBar } from 'expo-status-bar';

export default function LoginScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  // Login Form
  const { control: loginControl, handleSubmit: handleLoginSubmit, formState: { errors: loginErrors } } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      loginId: '',
      loginPass: ''
    }
  });

  // Register Form
  const { control: registerControl, handleSubmit: handleRegisterSubmit, formState: { errors: registerErrors }, watch, setValue } = useForm<RegisterStep1FormValues>({
    resolver: yupResolver(registerStep1Schema as any),
    defaultValues: {
      kayitTipi: 'telefon',
      ad: '',
      soyad: '',
      bayiIsmi: '',
      telefon: '',
      eposta: '',
      sifre: '',
      sifreTekrar: '',
      sozlesmeKabul: false
    }
  });

  const kayitTipi = watch('kayitTipi');

  const registerState = useRegisterStore((state) => state);
  const setField = useRegisterStore((state) => state.setField);

  // Temporary function to simulate login and bypass to dashboard
  const onLogin = (data: LoginFormValues) => {
    if (data.loginId.toLowerCase() === 'user') {
      router.replace('/user');
    } else {
      router.replace('/dashboard');
    }
  };

  const onRegisterStep1 = (data: RegisterStep1FormValues) => {
    // Save to Zustand store
    setField('ad', data.ad);
    setField('soyad', data.soyad);
    setField('kayitTipi', data.kayitTipi);
    if (data.bayiIsmi) setField('bayiIsmi', data.bayiIsmi);
    if (data.telefon) setField('telefon', data.telefon);
    if (data.eposta) setField('eposta', data.eposta);
    setField('sifre', data.sifre);
    setField('sifreTekrar', data.sifreTekrar);
    
    router.push('/register/corporate');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="dark" />
      
      {showSplash && <AnimatedSplash onAnimationComplete={() => setShowSplash(false)} />}

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Card Container */}
          <View className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm w-full max-w-md self-center">
            
            {/* Logo Section */}
            <View className="items-center mb-8">
              <View className="flex-row items-center">
                <Text className="text-4xl font-extrabold text-[#1c64f2] tracking-tighter">Hızlı</Text>
                <Text className="text-4xl font-extrabold text-[#0a1628] tracking-tight"> ihale</Text>
              </View>
              <Text className="text-sm text-gray-500 mt-2 font-medium">Kurumsal İhale ve Pazar Yeri</Text>
            </View>

            {/* Tabs */}
            <View className="flex-row mb-8">
              <TouchableOpacity 
                className={`flex-1 pb-3 border-b-2 items-center ${activeTab === 'login' ? 'border-[#1c64f2]' : 'border-gray-200'}`}
                onPress={() => setActiveTab('login')}
              >
                <Text className={`text-lg font-bold ${activeTab === 'login' ? 'text-[#1c64f2]' : 'text-gray-500'}`}>
                  Giriş Yap
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                className={`flex-1 pb-3 border-b-2 items-center ${activeTab === 'register' ? 'border-[#1c64f2]' : 'border-gray-200'}`}
                onPress={() => setActiveTab('register')}
              >
                <Text className={`text-lg font-bold ${activeTab === 'register' ? 'text-[#1c64f2]' : 'text-gray-500'}`}>
                  Kayıt Ol
                </Text>
              </TouchableOpacity>
            </View>

            {/* Login Form */}
            {activeTab === 'login' && (
              <View>
                {/* Email/Phone Input */}
                <Controller
                  control={loginControl}
                  name="loginId"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View className="mb-5">
                      <Text className="text-sm font-bold text-[#0a1628] mb-2">E-posta veya Telefon Numarası</Text>
                      <View className={`flex-row items-center bg-white border ${loginErrors.loginId ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 focus:border-[#1c64f2]`} style={{ height: 50 }}>
                        <User size={20} color={loginErrors.loginId ? '#ef4444' : '#6b7280'} />
                        <TextInput 
                          className="flex-1 ml-3 text-base text-gray-900 h-full"
                          placeholder="E-posta veya telefon giriniz"
                          placeholderTextColor="#9ca3af"
                          keyboardType="email-address"
                          autoCapitalize="none"
                          value={value}
                          onBlur={onBlur}
                          onChangeText={(t) => {
                            const isPhone = /^[\d\s+()]*$/.test(t);
                            if (isPhone && /\d/.test(t)) {
                              onChange(formatPhoneNumber(t));
                            } else {
                              onChange(t);
                            }
                          }}
                        />
                      </View>
                      {loginErrors.loginId && <Text className="text-red-500 text-xs mt-1.5 ml-1">{loginErrors.loginId.message}</Text>}
                    </View>
                  )}
                />

                {/* Password Input */}
                <Controller
                  control={loginControl}
                  name="loginPass"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View className="mb-2">
                      <Text className="text-sm font-bold text-[#0a1628] mb-2">Şifre</Text>
                      <View className={`flex-row items-center bg-white border ${loginErrors.loginPass ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 focus:border-[#1c64f2]`} style={{ height: 50 }}>
                        <Lock size={20} color={loginErrors.loginPass ? '#ef4444' : '#6b7280'} />
                        <TextInput 
                          className="flex-1 ml-3 text-base text-gray-900 h-full"
                          placeholder="Şifrenizi giriniz"
                          placeholderTextColor="#9ca3af"
                          secureTextEntry={!showPassword}
                          value={value}
                          onBlur={onBlur}
                          onChangeText={onChange}
                        />
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                          {showPassword ? (
                            <Eye size={20} color="#6b7280" />
                          ) : (
                            <EyeOff size={20} color="#6b7280" />
                          )}
                        </TouchableOpacity>
                      </View>
                      {loginErrors.loginPass && <Text className="text-red-500 text-xs mt-1.5 ml-1">{loginErrors.loginPass.message}</Text>}
                    </View>
                  )}
                />

                {/* Forgot Password */}
                <View className="items-end mb-6">
                  <TouchableOpacity>
                    <Text className="text-sm font-bold text-[#1c64f2]">Şifremi Unuttum</Text>
                  </TouchableOpacity>
                </View>

                {/* Submit Button */}
                <TouchableOpacity 
                  className="bg-[#1c64f2] py-4 rounded-xl items-center shadow-sm"
                  activeOpacity={0.8}
                  onPress={handleLoginSubmit(onLogin)}
                >
                  <Text className="text-white font-bold text-lg">Giriş Yap</Text>
                </TouchableOpacity>

                {/* Footer Switch */}
                <View className="flex-row justify-center mt-6">
                  <Text className="text-gray-500 text-sm">Hesabınız yok mu? </Text>
                  <TouchableOpacity onPress={() => setActiveTab('register')}>
                    <Text className="text-[#1c64f2] font-bold text-sm">Kayıt Ol</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* Register Form (Step 1) */}
            {activeTab === 'register' && (
              <View>
                <Text className="text-gray-500 text-center mb-6 text-[13px]">Hesap oluşturmak için aşağıdaki bilgileri doldurun</Text>

                {/* Toggle Telefon / E-posta */}
                <View className="flex-row bg-gray-50 rounded-xl p-1 mb-6 border border-gray-100">
                  <TouchableOpacity 
                    className={`flex-1 flex-row justify-center items-center py-2.5 rounded-lg shadow-sm ${kayitTipi === 'telefon' ? 'bg-white' : ''}`}
                    onPress={() => setValue('kayitTipi', 'telefon')}
                  >
                    <Phone size={16} color="#4b5563" />
                    <Text className={`ml-2 font-bold ${kayitTipi === 'telefon' ? 'text-gray-900' : 'text-gray-500'}`}>Telefon</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    className={`flex-1 flex-row justify-center items-center py-2.5 rounded-lg shadow-sm ${kayitTipi === 'eposta' ? 'bg-white' : ''}`}
                    onPress={() => setValue('kayitTipi', 'eposta')}
                  >
                    <Mail size={16} color="#4b5563" />
                    <Text className={`ml-2 font-bold ${kayitTipi === 'eposta' ? 'text-gray-900' : 'text-gray-500'}`}>E-posta</Text>
                  </TouchableOpacity>
                </View>

                {/* Ad Soyad */}
                <View className="flex-row gap-4 mb-4">
                  <View className="flex-1">
                    <Text className="text-sm text-gray-700 mb-1.5 ml-1">Ad <Text className="text-red-500">*</Text></Text>
                    <Controller
                      control={registerControl}
                      name="ad"
                      render={({ field: { onChange, onBlur, value } }) => (
                        <>
                          <TextInput 
                            className={`bg-white border ${registerErrors.ad ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 text-base text-gray-900 focus:border-[#1c64f2]`}
                            style={{ height: 50 }}
                            value={value}
                            onBlur={onBlur}
                            onChangeText={onChange}
                          />
                          {registerErrors.ad && <Text className="text-red-500 text-xs mt-1">{registerErrors.ad.message}</Text>}
                        </>
                      )}
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm text-gray-700 mb-1.5 ml-1">Soyad <Text className="text-red-500">*</Text></Text>
                    <Controller
                      control={registerControl}
                      name="soyad"
                      render={({ field: { onChange, onBlur, value } }) => (
                        <>
                          <TextInput 
                            className={`bg-white border ${registerErrors.soyad ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 text-base text-gray-900 focus:border-[#1c64f2]`}
                            style={{ height: 50 }}
                            value={value}
                            onBlur={onBlur}
                            onChangeText={onChange}
                          />
                          {registerErrors.soyad && <Text className="text-red-500 text-xs mt-1">{registerErrors.soyad.message}</Text>}
                        </>
                      )}
                    />
                  </View>
                </View>

                {/* Bayi İsmi */}
                <Controller
                  control={registerControl}
                  name="bayiIsmi"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View className="mb-4">
                      <View className="flex-row items-center mb-1.5 ml-1">
                        <Store size={14} color="#4b5563" />
                        <Text className="text-sm text-gray-700 ml-1.5">Bayi İsmi</Text>
                      </View>
                      <TextInput 
                        className={`bg-white border ${registerErrors.bayiIsmi ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 text-base text-gray-900 focus:border-[#1c64f2]`}
                        style={{ height: 50 }}
                        placeholder="Bayi veya Şirket Adı"
                        placeholderTextColor="#9ca3af"
                        value={value}
                        onBlur={onBlur}
                        onChangeText={onChange}
                      />
                      {registerErrors.bayiIsmi && <Text className="text-red-500 text-xs mt-1">{registerErrors.bayiIsmi.message}</Text>}
                    </View>
                  )}
                />

                {/* Telefon Numarası veya E-posta */}
                <Controller
                  control={registerControl}
                  name={kayitTipi === 'telefon' ? 'telefon' : 'eposta'}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View className="mb-4">
                      <View className="flex-row items-center mb-1.5 ml-1">
                        {kayitTipi === 'telefon' ? <Phone size={14} color="#4b5563" /> : <Mail size={14} color="#4b5563" />}
                        <Text className="text-sm text-gray-700 ml-1.5">
                          {kayitTipi === 'telefon' ? 'Telefon Numarası' : 'E-posta Adresi'} <Text className="text-red-500">*</Text>
                        </Text>
                      </View>
                      <TextInput 
                        className={`bg-white border ${registerErrors[kayitTipi === 'telefon' ? 'telefon' : 'eposta'] ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 text-base text-gray-900 focus:border-[#1c64f2]`}
                        style={{ height: 50 }}
                        placeholder={kayitTipi === 'telefon' ? "+90 (5XX) XXX XX XX" : "ornek@eposta.com"}
                        placeholderTextColor="#9ca3af"
                        keyboardType={kayitTipi === 'telefon' ? 'phone-pad' : 'email-address'}
                        autoCapitalize="none"
                        value={value}
                        onBlur={onBlur}
                        onChangeText={(t) => {
                          if (kayitTipi === 'telefon') {
                            onChange(formatPhoneNumber(t));
                          } else {
                            onChange(t);
                          }
                        }}
                      />
                      {registerErrors[kayitTipi === 'telefon' ? 'telefon' : 'eposta'] && (
                        <Text className="text-red-500 text-xs mt-1">
                          {registerErrors[kayitTipi === 'telefon' ? 'telefon' : 'eposta']?.message}
                        </Text>
                      )}
                    </View>
                  )}
                />

                {/* Şifre */}
                <Controller
                  control={registerControl}
                  name="sifre"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View className="mb-4">
                      <View className="flex-row items-center mb-1.5 ml-1">
                        <Lock size={14} color="#4b5563" />
                        <Text className="text-sm text-gray-700 ml-1.5">Şifre <Text className="text-red-500">*</Text></Text>
                      </View>
                      <View className={`flex-row items-center bg-white border ${registerErrors.sifre ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 focus:border-[#1c64f2]`} style={{ height: 50 }}>
                        <TextInput 
                          className="flex-1 text-base text-gray-900 h-full"
                          secureTextEntry={!showPassword}
                          value={value}
                          onBlur={onBlur}
                          onChangeText={onChange}
                        />
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                          {showPassword ? <Eye size={18} color="#6b7280" /> : <EyeOff size={18} color="#6b7280" />}
                        </TouchableOpacity>
                      </View>
                      {registerErrors.sifre && <Text className="text-red-500 text-xs mt-1">{registerErrors.sifre.message}</Text>}
                    </View>
                  )}
                />

                {/* Şifre Tekrar */}
                <Controller
                  control={registerControl}
                  name="sifreTekrar"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View className="mb-6">
                      <View className="flex-row items-center mb-1.5 ml-1">
                        <Lock size={14} color="#4b5563" />
                        <Text className="text-sm text-gray-700 ml-1.5">Şifre Tekrar <Text className="text-red-500">*</Text></Text>
                      </View>
                      <View className={`flex-row items-center bg-white border ${registerErrors.sifreTekrar ? 'border-red-500' : 'border-gray-300'} rounded-xl px-4 focus:border-[#1c64f2]`} style={{ height: 50 }}>
                        <TextInput 
                          className="flex-1 text-base text-gray-900 h-full"
                          secureTextEntry={!showPassword}
                          value={value}
                          onBlur={onBlur}
                          onChangeText={onChange}
                        />
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                          {showPassword ? <Eye size={18} color="#6b7280" /> : <EyeOff size={18} color="#6b7280" />}
                        </TouchableOpacity>
                      </View>
                      {registerErrors.sifreTekrar && <Text className="text-red-500 text-xs mt-1">{registerErrors.sifreTekrar.message}</Text>}
                    </View>
                  )}
                />

                {/* Checkbox */}
                <Controller
                  control={registerControl}
                  name="sozlesmeKabul"
                  render={({ field: { onChange, value } }) => (
                    <View className="mb-6 px-1">
                      <TouchableOpacity 
                        className="flex-row items-start"
                        onPress={() => onChange(!value)}
                        activeOpacity={0.7}
                      >
                        <View className={`w-5 h-5 rounded border items-center justify-center mt-0.5 mr-3 ${value ? 'bg-[#1c64f2] border-[#1c64f2]' : 'bg-white border-gray-300'}`}>
                          {value && <View className="w-2.5 h-2.5 bg-white rounded-sm" />}
                        </View>
                        <Text className="flex-1 text-[13px] text-gray-600 leading-5">
                          Kullanım Şartları ve Gizlilik Politikasını kabul ediyorum.
                        </Text>
                      </TouchableOpacity>
                      {registerErrors.sozlesmeKabul && <Text className="text-red-500 text-xs mt-1 ml-8">{registerErrors.sozlesmeKabul.message}</Text>}
                    </View>
                  )}
                />

                {/* Submit Button */}
                <TouchableOpacity 
                  className="bg-[#c3d4fe] py-4 rounded-xl flex-row items-center justify-center mb-4"
                  activeOpacity={0.8}
                  onPress={handleRegisterSubmit(onRegisterStep1)}
                >
                  <ArrowRight size={20} color="#0f45b5" style={{ marginRight: 8 }} />
                  <Text className="text-[#0f45b5] font-bold text-[15px]">Kayıt Ol</Text>
                </TouchableOpacity>

                {/* reCAPTCHA Text */}
                <Text className="text-[10px] text-gray-400 text-center leading-4 px-4 mb-4">
                  Bu site reCAPTCHA ile korunmaktadır. Google <Text className="underline">Gizlilik Politikası</Text> ve <Text className="underline">Hizmet Şartları</Text> geçerlidir.
                </Text>

                {/* Footer Switch */}
                <View className="flex-row justify-center mt-2 border-t border-gray-100 pt-6">
                  <Text className="text-gray-500 text-sm">Zaten hesabınız var mı? </Text>
                  <TouchableOpacity onPress={() => setActiveTab('login')}>
                    <Text className="text-[#1c64f2] font-bold text-sm">Giriş Yap</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
