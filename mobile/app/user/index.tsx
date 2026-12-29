import React, { useState, useMemo, useCallback } from 'react';
import { View, Text, FlatList, StatusBar, Modal, TouchableOpacity, TouchableWithoutFeedback, ScrollView } from 'react-native';
import { Check, X } from 'lucide-react-native';
import { useRouter, useLocalSearchParams, useFocusEffect } from 'expo-router';
import UserHeader from '../../components/user/UserHeader';
import AuctionCard, { AuctionCardProps } from '../../components/user/AuctionCard';
import NotificationModal from '../../components/user/NotificationModal';
import BidModal from '../../components/user/BidModal';

// Mock Data matching the screenshot
const mockAuctions: AuctionCardProps[] = [
  {
    id: '1',
    title: 'SEAT IBIZA 1.0 EcoTSI 2015',
    location: 'Karatay, Konya',
    bidCount: 14,
    timeLeft: '02:14:36',
    currentBid: '₺720.000',
    status: 'highest',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600&auto=format&fit=crop', 
  },
  {
    id: '2',
    title: '-POINT- VOLVO S90 B5 MHEV INSCRIPTI...',
    location: 'Karatay, Konya',
    bidCount: 32,
    timeLeft: '05:42:10',
    currentBid: '₺3.800.000',
    status: 'surpassed',
    isPoint: true,
    image: 'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?q=80&w=600&auto=format&fit=crop', 
  },
  {
    id: '3',
    title: 'VOLKSWAGEN PASSAT 1.6 TDI 2017',
    location: 'Selçuklu, Konya',
    bidCount: 24,
    timeLeft: '01:45:20',
    currentBid: '₺1.250.000',
    status: 'highest',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=600&auto=format&fit=crop', 
  },
  {
    id: '4',
    title: 'BMW 320i ED 40. YIL 2015',
    location: 'Meram, Konya',
    bidCount: 18,
    timeLeft: '03:10:15',
    currentBid: '₺1.450.000',
    status: 'surpassed',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=600&auto=format&fit=crop', 
  }
];

export default function UserHomeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [sortModalVisible, setSortModalVisible] = useState(false);
  const [notificationModalVisible, setNotificationModalVisible] = useState(false);
  const [activeSort, setActiveSort] = useState<string | null>(null);
  const [selectedAuction, setSelectedAuction] = useState<AuctionCardProps | null>(null);

  useFocusEffect(
    useCallback(() => {
      if (params.openNotification === 'true') {
        setNotificationModalVisible(true);
        router.setParams({ openNotification: '' });
      }
    }, [params.openNotification])
  );

  const sortOptions = [
    { id: 'price-asc', label: 'Ucuzdan Pahalıya' },
    { id: 'price-desc', label: 'Pahalıdan Ucuza' },
    { id: 'time-desc', label: 'Süresi En Çok' },
    { id: 'time-asc', label: 'Süresi En Az' },
  ];

  const sortedAuctions = useMemo(() => {
    let result = [...mockAuctions];
    
    if (activeSort === 'price-asc') {
      result.sort((a, b) => Number(a.currentBid.replace(/\D/g, '')) - Number(b.currentBid.replace(/\D/g, '')));
    } else if (activeSort === 'price-desc') {
      result.sort((a, b) => Number(b.currentBid.replace(/\D/g, '')) - Number(a.currentBid.replace(/\D/g, '')));
    } else if (activeSort === 'time-asc') {
      result.sort((a, b) => {
         const tA = a.timeLeft.split(':').reduce((acc,time) => (60 * acc) + +time, 0);
         const tB = b.timeLeft.split(':').reduce((acc,time) => (60 * acc) + +time, 0);
         return tA - tB;
      });
    } else if (activeSort === 'time-desc') {
      result.sort((a, b) => {
         const tA = a.timeLeft.split(':').reduce((acc,time) => (60 * acc) + +time, 0);
         const tB = b.timeLeft.split(':').reduce((acc,time) => (60 * acc) + +time, 0);
         return tB - tA;
      });
    }
    
    return result;
  }, [activeSort]);

  const handleSortSelect = (id: string) => {
    setActiveSort(id);
    setSortModalVisible(false);
  };

  return (
    <View className="flex-1 bg-[#f8f9fb]">
      <StatusBar barStyle="light-content" />
      
      {/* Curved Header */}
      <UserHeader 
        onSortPress={() => setSortModalVisible(true)} 
        onNotificationPress={() => setNotificationModalVisible(true)}
      />

      {/* Main List */}
      <FlatList
        data={sortedAuctions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={5}
        removeClippedSubviews={true}
        ListHeaderComponent={() => (
          <Text className="text-sm font-bold text-[#0a1628] mb-4">AKTİF İHALELER</Text>
        )}
        renderItem={({ item }) => (
          <AuctionCard 
            {...item} 
            onBidPress={() => setSelectedAuction(item)}
            onDetailPress={() => router.push(`/auction/${item.id}`)}
          />
        )}
      />

      {/* Sort Modal */}
      <Modal
        visible={sortModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setSortModalVisible(false)}
      >
        <TouchableOpacity 
          className="flex-1 bg-black/50 justify-end" 
          activeOpacity={1} 
          onPress={() => setSortModalVisible(false)}
        >
          <TouchableWithoutFeedback>
            <View className="bg-white rounded-t-3xl pt-3 pb-10 px-6 max-h-[80%]">
              {/* Drag Handle */}
              <View className="w-12 h-1.5 bg-gray-200 rounded-full self-center mb-5" />

              <View className="flex-row justify-between items-center mb-6">
                <Text className="text-xl font-bold text-[#0a1628]">Sırala</Text>
                <TouchableOpacity onPress={() => setSortModalVisible(false)} className="p-2 bg-gray-100 rounded-full">
                  <X size={20} color="#6b7280" />
                </TouchableOpacity>
              </View>

              <ScrollView 
                contentContainerStyle={{ paddingBottom: 20 }}
                showsVerticalScrollIndicator={false}
              >
                <View className="gap-3">
                  {sortOptions.map((option) => {
                    const isActive = activeSort === option.id;
                    return (
                      <TouchableOpacity
                        key={option.id}
                        onPress={() => handleSortSelect(option.id)}
                        className={`flex-row items-center justify-between p-4 rounded-xl border ${isActive ? 'border-[#1c64f2] bg-blue-50' : 'border-gray-200 bg-white'}`}
                      >
                        <Text className={`text-base font-medium ${isActive ? 'text-[#1c64f2]' : 'text-gray-700'}`}>
                          {option.label}
                        </Text>
                        {isActive && <Check size={20} color="#1c64f2" />}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </TouchableOpacity>
      </Modal>

      {/* Notification Modal */}
      <NotificationModal 
        visible={notificationModalVisible}
        onClose={() => setNotificationModalVisible(false)}
      />

      <BidModal 
        visible={!!selectedAuction}
        onClose={() => setSelectedAuction(null)}
        auction={selectedAuction}
      />
    </View>
  );
}
