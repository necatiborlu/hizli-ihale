import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,

  Alert,
  Image
} from 'react-native';
import { ArrowLeft, Edit3, Trash2, Clock, ChevronRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useDraftStore } from '../store/useDraftStore';
import { SafeAreaView } from 'react-native-safe-area-context';

const MOCK_DRAFTS = [
  {
    id: '1',
    brand: 'BMW',
    model: '320i M Sport',
    year: '2020',
    date: '10 Kasım 2023, 14:30',
    price: '1.850.000 ₺',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=200&q=80'
  },
  {
    id: '2',
    brand: 'Mercedes-Benz',
    model: 'C200 d AMG',
    year: '2019',
    date: '8 Kasım 2023, 09:15',
    price: '2.100.000 ₺',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=200&q=80'
  },
  {
    id: '3',
    brand: 'Volkswagen',
    model: 'Golf 1.5 TSI R-Line',
    year: '2022',
    date: '5 Kasım 2023, 16:45',
    price: '1.450.000 ₺',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=200&q=80'
  }
];

export default function Drafts() {
  const router = useRouter();
  const drafts = useDraftStore((state) => state.drafts);
  const removeDraft = useDraftStore((state) => state.removeDraft);

  const handleDelete = (id: string) => {
    Alert.alert(
      "Taslağı Sil",
      "Bu ihale taslağını silmek istediğinize emin misiniz? Bu işlem geri alınamaz.",
      [
        { text: "İptal", style: "cancel" },
        { 
          text: "Sil", 
          style: "destructive", 
          onPress: () => removeDraft(id)
        }
      ]
    );
  };

  const handleEdit = (id: string) => {
    router.push(`/edit-vehicle?id=${id}`);
  };

  return (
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
            <Text className="text-[#0a1628] font-bold text-xl">Taslak İhaleler</Text>
            <Text className="text-gray-500 text-xs mt-0.5">Henüz başlatılmamış ihale kayıtlarınız</Text>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        {drafts.map((draft) => (
          <View key={draft.id} className="bg-white rounded-2xl p-4 mb-4 border border-gray-100 shadow-sm">
            
            {/* Top Row: Title & Badge */}
            <View className="flex-row justify-between items-start mb-3">
              <View className="flex-row items-center gap-3">
                <Image 
                  source={{ uri: draft.image }} 
                  className="w-14 h-14 rounded-lg bg-gray-100" 
                  resizeMode="cover" 
                />
                <View>
                  <Text className="text-base font-bold text-gray-900">{draft.brand} {draft.model}</Text>
                  <Text className="text-xs font-medium text-gray-500">{draft.year} Model</Text>
                </View>
              </View>
              <View className="bg-orange-100 px-2.5 py-1 rounded-md">
                <Text className="text-orange-600 text-[10px] font-bold tracking-wide">TASLAK</Text>
              </View>
            </View>

            {/* Info Rows */}
            <View className="bg-gray-50 rounded-xl p-3 mb-4 space-y-2 gap-2 border border-gray-100">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-1.5">
                  <Clock size={14} color="#6b7280" />
                  <Text className="text-xs text-gray-600">Son Düzenleme:</Text>
                </View>
                <Text className="text-xs font-medium text-gray-900">{draft.date}</Text>
              </View>
              
              <View className="h-[1px] bg-gray-200" />
              
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-gray-600 font-medium">Hedeflenen Fiyat:</Text>
                <Text className="text-[13px] font-bold text-gray-900">{draft.price}</Text>
              </View>
            </View>

            {/* Actions */}
            <View className="flex-row gap-3">
              <TouchableOpacity 
                className="flex-row items-center justify-center p-3 rounded-xl border border-red-100 bg-red-50"
                onPress={() => handleDelete(draft.id)}
              >
                <Trash2 size={18} color="#ef4444" />
              </TouchableOpacity>

              <TouchableOpacity 
                className="flex-1 flex-row items-center justify-center gap-2 bg-[#003366] p-3 rounded-xl shadow-sm"
                onPress={() => handleEdit(draft.id)}
              >
                <Edit3 size={18} color="#ffffff" />
                <Text className="text-white font-medium text-sm">Düzenlemeye Devam Et</Text>
              </TouchableOpacity>
            </View>

          </View>
        ))}
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
}
