import BottomTabBar from '../components/BottomTabBar';
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Search, 
  Plus, 
  MoreVertical, 
  Package, 
  Gavel, 
  CheckCircle2, 
  Wallet, 
  AlertTriangle,
  ArrowLeft
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Alert } from 'react-native';
import { Vehicle } from '../types';

// MOCK DATA based on user's image
const MOCK_VEHICLES: Vehicle[] = [
  {
    id: '1',
    brand: 'Volkswagen',
    model: 'Passat',
    subModel: '1.5 TSI Business DSG',
    year: '2023',
    km: '12,450 km',
    status: 'İHALEDE',
    expert: 'Hatasız',
    expertColor: 'green',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=200&q=80'
  },
  {
    id: '2',
    brand: 'BMW',
    model: '320i',
    subModel: 'M Sport',
    year: '2022',
    km: '28,900 km',
    status: 'STOKTA',
    expert: '2 Parça Boya',
    expertColor: 'orange',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=200&q=80'
  },
  {
    id: '3',
    brand: 'Renault',
    model: 'Megane',
    subModel: '1.3 TCe Joy',
    year: '2021',
    km: '45,120 km',
    status: 'SATILDI',
    expert: 'Hatasız',
    expertColor: 'green',
    image: 'https://images.unsplash.com/photo-1610647752706-3bb12232b3ab?w=200&q=80'
  },
  {
    id: '4',
    brand: 'Mercedes-Benz',
    model: 'C200',
    subModel: 'AMG Edition',
    year: '2024',
    km: '5,200 km',
    status: 'İHALEDE',
    expert: 'Hatasız',
    expertColor: 'green',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=200&q=80'
  }
];

export default function Vehicles() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusStyle = (status?: string) => {
    switch(status) {
      case 'İHALEDE': return 'bg-blue-50 text-blue-600';
      case 'STOKTA': return 'bg-gray-100 text-gray-600';
      case 'SATILDI': return 'bg-green-50 text-green-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const handleOptions = (car: Vehicle) => {
    Alert.alert(
      "Seçenekler",
      `${car.brand} ${car.model} aracı için işlem seçin`,
      [
        {
          text: "Düzenle",
          onPress: () => router.push(`/edit-vehicle?id=${car.id}`)
        },
        {
          text: "Sil",
          style: "destructive",
          onPress: () => {
            Alert.alert(
              "Emin misiniz?",
              "Bu aracı sistemden silmek istediğinize emin misiniz? Bu işlem geri alınamaz.",
              [
                { text: "İptal", style: "cancel" },
                { text: "Evet, Sil", style: "destructive", onPress: () => Alert.alert("Başarılı", "Araç silindi.") }
              ]
            );
          }
        },
        {
          text: "İptal",
          style: "cancel"
        }
      ]
    );
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="bg-[#f8f9fb] flex-1">
      {/* Header */}
      <View className="bg-white border-b border-gray-200">
        <View className="flex-row items-center justify-between p-4 pb-2">
          <View className="flex-row items-center flex-1">
            <View>
              <Text className="text-[#0a1628] font-bold text-xl">Araç Envanteri</Text>
              <Text className="text-gray-500 text-xs mt-0.5">Toplam 1,248 adet kayıtlı araç</Text>
            </View>
          </View>
          
          <TouchableOpacity 
            className="bg-[#003366] px-3 py-2 rounded-xl flex-row items-center"
            onPress={() => router.push('/add-vehicle')}
          >
            <Plus size={16} color="#ffffff" />
            <Text className="text-white font-bold text-xs ml-1">Yeni Araç</Text>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="px-4 py-2 mb-2">
          <View className="flex-row items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
            <Search size={18} color="#9ca3af" />
            <TextInput 
              placeholder="Envanterde ara (Şasi, Plaka, Model...)"
              placeholderTextColor="#9ca3af"
              className="flex-1 ml-2 text-sm text-gray-800"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        
        {/* Horizontal Stats Cards */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          className="mt-4 mb-2"
          contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
        >
          <View className="bg-white border border-gray-200 rounded-xl p-3 w-40 shadow-sm">
            <View className="flex-row justify-between items-start mb-2">
              <Text className="text-xs font-medium text-gray-500 uppercase tracking-wider">Stokta</Text>
              <Package size={16} color="#3b82f6" />
            </View>
            <Text className="text-2xl font-bold text-[#0a1628]">842</Text>
            <Text className="text-[10px] font-bold text-green-600 mt-1">~ +12% geçen ay</Text>
          </View>

          <View className="bg-white border border-gray-200 rounded-xl p-3 w-40 shadow-sm">
            <View className="flex-row justify-between items-start mb-2">
              <Text className="text-xs font-medium text-gray-500 uppercase tracking-wider">İhalede</Text>
              <Gavel size={16} color="#ea580c" />
            </View>
            <Text className="text-2xl font-bold text-[#0a1628]">156</Text>
            <Text className="text-[10px] font-bold text-gray-500 mt-1">Aktif oturumlar</Text>
          </View>

          <View className="bg-white border border-gray-200 rounded-xl p-3 w-40 shadow-sm">
            <View className="flex-row justify-between items-start mb-2">
              <Text className="text-xs font-medium text-gray-500 uppercase tracking-wider">Satıldı (Bu Ay)</Text>
              <CheckCircle2 size={16} color="#10b981" />
            </View>
            <Text className="text-2xl font-bold text-[#0a1628]">250</Text>
            <Text className="text-[10px] font-bold text-green-600 mt-1">~ Hedefin %92'si</Text>
          </View>

          <View className="bg-white border border-gray-200 rounded-xl p-3 w-40 shadow-sm">
            <View className="flex-row justify-between items-start mb-2">
              <Text className="text-xs font-medium text-gray-500 uppercase tracking-wider">Toplam Değer</Text>
              <Wallet size={16} color="#6366f1" />
            </View>
            <Text className="text-2xl font-bold text-[#0a1628]">₺42.5M</Text>
            <Text className="text-[10px] font-bold text-gray-500 mt-1">Tahmini piyasa değeri</Text>
          </View>
        </ScrollView>

        {/* Vehicles List */}
        <View className="p-4">
          <View className="flex-row items-center justify-between mb-3 px-1">
            <Text className="text-xs font-bold text-gray-400">MARKA / MODEL</Text>
            <Text className="text-xs font-bold text-gray-400">DURUM</Text>
          </View>

          {MOCK_VEHICLES.map((car) => (
            <View key={car.id} className="bg-white rounded-2xl p-4 mb-3 border border-gray-100 shadow-sm flex-row items-center">
              
              <Image 
                source={{ uri: car.image }} 
                className="w-11 h-11 rounded-lg bg-gray-100 mr-3" 
                resizeMode="cover" 
              />
              
              <View className="flex-1 justify-center">
                <Text className="text-sm font-bold text-[#0a1628]" numberOfLines={1}>
                  {car.brand} {car.model}
                </Text>
                <Text className="text-xs text-gray-500 mb-1" numberOfLines={1}>
                  {car.subModel}
                </Text>
                
                <View className="flex-row items-center gap-2">
                  <Text className="text-[11px] font-semibold text-gray-600">{car.year}</Text>
                  <Text className="text-[10px] text-gray-300">•</Text>
                  <Text className="text-[11px] font-semibold text-gray-600">{car.km}</Text>
                </View>
              </View>

              <View className="items-end justify-center ml-2">
                <View className={`px-2 py-1 rounded-md mb-2 ${getStatusStyle(car.status)}`}>
                  <Text className="text-[10px] font-bold">{car.status}</Text>
                </View>

                <View className="flex-row items-center">
                  {car.expertColor === 'green' ? (
                    <CheckCircle2 size={12} color="#10b981" />
                  ) : (
                    <AlertTriangle size={12} color="#f97316" />
                  )}
                  <Text 
                    className={`text-[10px] font-bold ml-1 ${car.expertColor === 'green' ? 'text-green-600' : 'text-orange-500'}`}
                  >
                    {car.expert}
                  </Text>
                </View>
              </View>

              <TouchableOpacity 
                className="pl-3 py-2"
                onPress={() => handleOptions(car)}
              >
                <MoreVertical size={20} color="#9ca3af" />
              </TouchableOpacity>
              
            </View>
          ))}
        </View>

        <View className="h-10" />
      </ScrollView>
      <BottomTabBar />
    </SafeAreaView>
  );
}
