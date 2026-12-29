import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Switch, Platform, Modal, ScrollView, TouchableWithoutFeedback, Image as RNImage } from 'react-native';
import { ChevronDown, Calendar, X, UploadCloud, XCircle, LucideIcon } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';
import * as ImagePicker from 'expo-image-picker';
import { Controller, useFormContext } from 'react-hook-form';

export function RHFFormInput({ name, ...props }: Omit<FormInputProps, 'value' | 'onChangeText'> & { name: string }) {
  const { control } = useFormContext();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <View>
          <FormInput 
            {...props} 
            value={value || ''} 
            onChangeText={onChange} 
          />
          {error && <Text className="text-red-500 text-xs ml-1 mt-[-10px] mb-2">{error.message}</Text>}
        </View>
      )}
    />
  );
}

export function RHFFormSelect({ name, ...props }: Omit<FormSelectProps, 'value'> & { name: string }) {
  const { control } = useFormContext();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value }, fieldState: { error } }) => (
        <View>
          <FormSelect 
            {...props} 
            value={value || ''} 
          />
          {error && <Text className="text-red-500 text-xs ml-1 mt-[-10px] mb-2">{error.message}</Text>}
        </View>
      )}
    />
  );
}

export function RHFDateInput({ name, ...props }: Omit<DateInputProps, 'value' | 'onChangeText'> & { name: string }) {
  const { control } = useFormContext();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <View>
          <DateInput 
            {...props} 
            value={value || ''} 
            onChangeText={onChange} 
          />
          {error && <Text className="text-red-500 text-xs ml-1 mt-[-10px] mb-2">{error.message}</Text>}
        </View>
      )}
    />
  );
}

interface FormInputProps {
  label: string;
  placeholder?: string;
  value: string;
  onChangeText?: (text: string) => void;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  required?: boolean;
  isCurrency?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  secureTextEntry?: boolean;
}

export function FormInput({ label, placeholder, value, onChangeText, keyboardType = 'default', required = false, isCurrency = false, multiline = false, numberOfLines = 1, secureTextEntry = false }: FormInputProps) {
  const handleChange = (text: string) => {
    if (!onChangeText) return;
    
    if (isCurrency) {
      const numericValue = text.replace(/\D/g, '');
      if (!numericValue) {
        onChangeText('');
        return;
      }
      const formatted = numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      onChangeText(formatted);
    } else {
      onChangeText(text);
    }
  };

  return (
    <View className="mb-4">
      <Text className="text-sm text-gray-700 mb-1.5 font-medium">
        {label} {required && <Text className="text-red-500">*</Text>}
      </Text>
      <View className={`flex-row items-center border border-gray-300 rounded-lg bg-white px-3.5 ${multiline ? 'py-2' : ''}`}>
        <TextInput
          className={`flex-1 py-3.5 text-[15px] text-gray-900 ${multiline ? 'h-24' : ''}`}
          placeholder={placeholder}
          placeholderTextColor="#9ca3af"
          value={value}
          onChangeText={handleChange}
          keyboardType={isCurrency ? 'numeric' : keyboardType}
          multiline={multiline}
          numberOfLines={numberOfLines}
          secureTextEntry={secureTextEntry}
          textAlignVertical={multiline ? 'top' : 'center'}
        />
        {isCurrency && (
          <Text className="text-[15px] text-gray-500 font-medium ml-2">₺</Text>
        )}
      </View>
    </View>
  );
}

interface FormSelectProps {
  label: string;
  placeholder: string;
  value: string;
  onPress?: () => void;
  required?: boolean;
}

export function FormSelect({ label, placeholder, value, onPress, required = false }: FormSelectProps) {
  return (
    <View className="mb-4">
      <Text className="text-sm text-gray-700 mb-1.5 font-medium">
        {label} {required && <Text className="text-red-500">*</Text>}
      </Text>
      <TouchableOpacity 
        className="flex-row items-center border border-gray-300 rounded-lg p-3.5 bg-white"
        activeOpacity={0.7}
        onPress={onPress}
      >
        <Text className={`flex-1 text-[15px] ${value ? 'text-gray-900' : 'text-gray-400'}`}>
          {value || placeholder}
        </Text>
        <ChevronDown size={18} color="#6b7280" />
      </TouchableOpacity>
    </View>
  );
}

interface DateInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText?: (text: string) => void;
}

export function DateInput({ label, placeholder, value, onChangeText }: DateInputProps) {
  const handleDateChange = (text: string) => {
    // Sadece rakamları al
    let cleaned = text.replace(/\D/g, '');
    if (cleaned.length > 8) cleaned = cleaned.slice(0, 8);

    // DD/MM/YYYY formatına çevir
    let formatted = cleaned;
    if (cleaned.length >= 3 && cleaned.length <= 4) {
      formatted = `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`;
    } else if (cleaned.length > 4) {
      formatted = `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}/${cleaned.slice(4)}`;
    }

    if (onChangeText) {
      onChangeText(formatted);
    }
  };

  return (
    <View className="mb-4">
      {label ? <Text className="text-sm text-gray-700 mb-1.5 font-medium">{label}</Text> : null}
      <View className="flex-row items-center border border-gray-300 rounded-lg bg-white px-3.5">
        <Calendar size={18} color="#6b7280" className="mr-2" />
        <TextInput
          className="flex-1 py-3.5 text-[15px] text-gray-900"
          placeholder={placeholder}
          placeholderTextColor="#9ca3af"
          value={value}
          onChangeText={handleDateChange}
          keyboardType="numeric"
          maxLength={10}
        />
      </View>
    </View>
  );
}

interface ToggleRowProps {
  title: string;
  description?: string;
  value: boolean;
  onValueChange: (val: boolean) => void;
}

export function ToggleRow({ title, description, value, onValueChange }: ToggleRowProps) {
  return (
    <View className="flex-row items-center justify-between py-3">
      <View className="flex-1 pr-4">
        <Text className="text-[15px] font-medium text-gray-900">{title}</Text>
        {description && (
          <Text className="text-xs text-gray-500 mt-0.5">{description}</Text>
        )}
      </View>
      <Switch 
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#d1d5db', true: Colors.primary }}
        thumbColor={Platform.OS === 'ios' ? '#ffffff' : (value ? '#ffffff' : '#f4f3f4')}
      />
    </View>
  );
}

export function SectionTitle({ title, icon: Icon }: { title: string, icon?: LucideIcon | React.ElementType }) {
  return (
    <View className="flex-row items-center gap-2 mb-4">
      {Icon && <Icon size={20} color={Colors.primary} />}
      <Text className="text-lg font-bold text-[#0a1628]">{title}</Text>
    </View>
  );
}

export function SubTitle({ title }: { title: string }) {
  return (
    <Text className="text-xs font-bold text-primary tracking-widest uppercase mb-4 mt-2">
      {title}
    </Text>
  );
}

export interface SelectionModalProps {
  visible: boolean;
  title: string;
  options: string[];
  onSelect: (option: string) => void;
  onClose: () => void;
}

export function SelectionModal({ visible, title, options, onSelect, onClose }: SelectionModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <TouchableWithoutFeedback onPress={onClose}>
        <View className="flex-1 justify-end" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <TouchableWithoutFeedback>
            <View className="bg-white rounded-t-3xl pt-5 pb-8 px-5 max-h-[80%]">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-xl font-bold text-gray-900">{title}</Text>
                <TouchableOpacity onPress={onClose} className="p-2 -mr-2 bg-gray-100 rounded-full">
                  <X size={20} color="#6b7280" />
                </TouchableOpacity>
              </View>
              <ScrollView showsVerticalScrollIndicator={false}>
                {options.map((opt, idx) => (
                  <TouchableOpacity 
                    key={idx} 
                    className="py-4 border-b border-gray-100"
                    onPress={() => {
                      onSelect(opt);
                      onClose();
                    }}
                  >
                    <Text className="text-[16px] text-gray-800">{opt}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

export interface ImagePickerBoxProps {
  title?: string;
  subtitle?: string;
  images: string[];
  onAddImages: (uris: string[]) => void;
  onRemoveImage: (index: number) => void;
  maxImages?: number;
}

export function ImagePickerBox({ 
  title = "Görsel Yükle", 
  subtitle = "Fotoğrafları seçmek için tıklayın", 
  images, 
  onAddImages, 
  onRemoveImage,
  maxImages = 10
}: ImagePickerBoxProps) {
  
  const pickImage = async () => {
    if (images.length >= maxImages) {
      alert(`En fazla ${maxImages} görsel yükleyebilirsiniz.`);
      return;
    }
    
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (permissionResult.granted === false) {
      alert("Galeriye erişim izni gereklidir!");
      return;
    }
    
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      selectionLimit: maxImages - images.length,
      quality: 0.8,
    });
    
    if (!result.canceled) {
      const selectedUris = result.assets.map(asset => asset.uri);
      onAddImages(selectedUris);
    }
  };

  return (
    <View className="mb-4">
      <TouchableOpacity 
        onPress={pickImage}
        className="border-2 border-dashed border-gray-300 rounded-xl py-8 items-center justify-center bg-gray-50"
        activeOpacity={0.7}
      >
        <UploadCloud size={32} color="#3b82f6" className="mb-2" />
        <Text className="text-sm text-blue-600 font-medium">{title}</Text>
        <Text className="text-xs text-gray-400 mt-1">{subtitle}</Text>
      </TouchableOpacity>

      {images.length > 0 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-4 flex-row">
          {images.map((uri, idx) => (
            <View key={idx} className="mr-4 relative">
              <RNImage source={{ uri }} className="w-24 h-24 rounded-lg bg-gray-200" />
              <TouchableOpacity 
                onPress={() => onRemoveImage(idx)}
                className="absolute -top-2 -right-2 bg-white rounded-full shadow-sm"
              >
                <XCircle size={22} color="#ef4444" />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
