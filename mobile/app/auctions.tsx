import BottomTabBar from '../components/BottomTabBar';
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,

  Image,
  Alert
} from 'react-native';
import { ArrowLeft, Clock, CarFront, Ban, Edit3, CheckCircle2 } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';
import { SafeAreaView } from 'react-native-safe-area-context';

const MOCK_LIVE_AUCTIONS = [
  {
    id: '1',
    brand: 'Mercedes-Benz',
    model: 'E 180 Edition 1 AMG',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=300&q=80',
    timeRemaining: '04:22',
    highestBid: '3.150.000 ₺',
    highestBidder: 'Borusan Oto'
  },
  {
    id: '2',
    brand: 'BMW',
    model: '520i M Sport',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=300&q=80',
    timeRemaining: '12:45',
    highestBid: '3.450.000 ₺',
    highestBidder: 'Kosifler Oto'
  }
];

const MOCK_FINISHED_AUCTIONS = [
  {
    id: '3',
    brand: 'Volkswagen',
    model: 'Passat 1.5 TSI Elegance',
    year: '2021',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=300&q=80',
    closedPrice: '1.850.000 ₺',
    winner: 'Doğuş Oto',
    closedDate: '10 Kasım 2023, 16:00'
  }
];

export default function Auctions() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'live' | 'finished'>('live');

  const handleStopAuction = () => {
    Alert.alert(
      "İhaleyi Durdur",
      "Bu ihaleyi durdurmak istediğinize emin misiniz? Devam eden teklifler iptal edilecek.",
      [
        { text: "Vazgeç", style: "cancel" },
        { text: "Durdur", style: "destructive", onPress: () => console.log('Durduruldu') }
      ]
    );
  };

  const handleApproveSale = () => {
    Alert.alert(
      "Satışı Onayla",
      "Bu aracı kazanan bayiye satış işlemini başlatmak üzeresiniz. Onaylıyor musunuz?",
      [
        { text: "İptal", style: "cancel" },
        { text: "Satışı Onayla", onPress: () => console.log('Onaylandı') }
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
              <Text className="text-[#0a1628] font-bold text-xl">İhaleler Yönetimi</Text>
              <Text className="text-gray-500 text-xs mt-0.5">Sistemdeki tüm ihalelerinizi yönetin</Text>
            </View>
          </View>
        </View>

        {/* Custom Tabs */}
        <View className="flex-row px-4 pt-2">
          <TouchableOpacity 
            className={`flex-1 pb-3 items-center border-b-2 ${activeTab === 'live' ? 'border-[#ea580c]' : 'border-transparent'}`}
            onPress={() => setActiveTab('live')}
          >
            <Text className={`font-bold ${activeTab === 'live' ? 'text-[#ea580c]' : 'text-gray-400'}`}>Canlı İhaleler</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            className={`flex-1 pb-3 items-center border-b-2 ${activeTab === 'finished' ? 'border-[#003366]' : 'border-transparent'}`}
            onPress={() => setActiveTab('finished')}
          >
            <Text className={`font-bold ${activeTab === 'finished' ? 'text-[#003366]' : 'text-gray-400'}`}>Biten İhaleler</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        {activeTab === 'live' && MOCK_LIVE_AUCTIONS.map((auction) => (
          <View key={auction.id} className="bg-white rounded-2xl p-4 mb-4 border border-gray-100 shadow-sm">
            {/* Top Row: Image & Title */}
            <View className="flex-row items-center gap-3 mb-4">
              <Image 
                source={{ uri: auction.image }} 
                className="w-16 h-16 rounded-xl bg-gray-100" 
                resizeMode="cover" 
              />
              <View className="flex-1">
                <Text className="text-base font-bold text-gray-900" numberOfLines={1}>{auction.brand} {auction.model}</Text>
                <Text className="text-xs font-medium text-gray-500 mb-1.5">{auction.year} Model</Text>
                <View className="flex-row items-center gap-1 bg-red-50 self-start px-2 py-0.5 rounded-md">
                  <Clock size={12} color="#ef4444" />
                  <Text className="text-red-600 text-xs font-bold">{auction.timeRemaining}</Text>
                </View>
              </View>
            </View>

            {/* Info Rows */}
            <View className="bg-gray-50 rounded-xl p-3 mb-4 border border-gray-100">
              <View className="flex-row justify-between items-center mb-1.5">
                <Text className="text-xs text-gray-500 font-medium">En Yüksek Teklif:</Text>
                <Text className="text-sm font-bold text-gray-900">{auction.highestBid}</Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-xs text-gray-500 font-medium">Teklif Sahibi:</Text>
                <Text className="text-xs font-bold text-[#003366]">{auction.highestBidder}</Text>
              </View>
            </View>

            {/* Actions */}
            <View className="flex-row gap-3">
              <TouchableOpacity 
                className="flex-1 flex-row items-center justify-center gap-2 border border-red-200 bg-red-50 p-2.5 rounded-xl"
                onPress={handleStopAuction}
              >
                <Ban size={16} color="#ef4444" />
                <Text className="text-red-600 font-semibold text-sm">Durdur</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                className="flex-1 flex-row items-center justify-center gap-2 border border-gray-300 bg-white p-2.5 rounded-xl shadow-sm"
                onPress={() => router.push(`/edit-vehicle?id=${auction.id}`)}
              >
                <Edit3 size={16} color="#4b5563" />
                <Text className="text-gray-700 font-semibold text-sm">Düzenle</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {activeTab === 'finished' && MOCK_FINISHED_AUCTIONS.map((auction) => (
          <View key={auction.id} className="bg-white rounded-2xl p-4 mb-4 border border-gray-100 shadow-sm opacity-90">
            {/* Top Row: Image & Title */}
            <View className="flex-row items-center gap-3 mb-4">
              <Image 
                source={{ uri: auction.image }} 
                className="w-16 h-16 rounded-xl bg-gray-100 opacity-80" 
                resizeMode="cover" 
              />
              <View className="flex-1">
                <Text className="text-base font-bold text-gray-700" numberOfLines={1}>{auction.brand} {auction.model}</Text>
                <Text className="text-xs font-medium text-gray-500 mb-1.5">{auction.year} Model</Text>
                <View className="bg-gray-100 self-start px-2 py-0.5 rounded-md">
                  <Text className="text-gray-600 text-xs font-bold">KAPANDI</Text>
                </View>
              </View>
            </View>

            {/* Info Rows */}
            <View className="bg-green-50 rounded-xl p-3 mb-4 border border-green-100">
              <View className="flex-row justify-between items-center mb-1.5">
                <Text className="text-xs text-green-700 font-medium">Kapanış Fiyatı:</Text>
                <Text className="text-sm font-bold text-green-800">{auction.closedPrice}</Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-xs text-green-700 font-medium">Kazanan Bayi:</Text>
                <Text className="text-xs font-bold text-[#003366]">{auction.winner}</Text>
              </View>
            </View>

            {/* Actions */}
            <View className="flex-row gap-3">
              <TouchableOpacity 
                className="flex-[2] flex-row items-center justify-center gap-2 bg-[#003366] p-3 rounded-xl shadow-sm"
                onPress={handleApproveSale}
              >
                <CheckCircle2 size={18} color="#ffffff" />
                <Text className="text-white font-semibold text-sm">Satışı Onayla</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                className="flex-1 flex-row items-center justify-center p-3 rounded-xl border border-gray-200 bg-gray-50"
                onPress={() => Alert.alert("Satışı İptal Et", "Bu satışı iptal etmek istediğinize emin misiniz?", [{text: "Vazgeç", style: "cancel"}, {text: "İptal Et", style: "destructive"}])}
              >
                <Text className="text-gray-600 font-semibold text-sm">İptal Et</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <View className="h-10" />
      </ScrollView>
      <BottomTabBar />
    </SafeAreaView>
  );
}
