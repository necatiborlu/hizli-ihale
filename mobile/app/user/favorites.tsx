import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import FavoriteCard from '../../components/user/FavoriteCard';
import BidModal from '../../components/user/BidModal';
import { AuctionCardProps } from '../../components/user/AuctionCard';
import { AuctionData } from '../../types';

import { StatusBar } from 'expo-status-bar';

export default function FavoritesScreen() {
  const [bidModalVisible, setBidModalVisible] = useState(false);
  const [selectedAuction, setSelectedAuction] = useState<AuctionCardProps | null>(null);
  const router = useRouter();

  const handleOpenBidModal = (auctionData: AuctionData) => {
    setSelectedAuction(auctionData);
    setBidModalVisible(true);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="dark" />
      
      {/* Header */}
      <View className="px-6 pt-2 pb-4 bg-white border-b border-gray-100">
        <Text className="text-2xl font-bold text-[#0a1628] text-center">Favorilerim</Text>
      </View>

      {/* Content */}
      <View className="flex-1 bg-[#f4f6f9]">
        <ScrollView className="flex-1 px-4 pt-5" showsVerticalScrollIndicator={false}>
        
        {/* Renault Megane */}
        <FavoriteCard 
          id="1"
          image="https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=800&auto=format&fit=crop"
          title="2021 Renault Megane"
          subtitle="1.3 TCe Joy EDC 140 bg"
          timeLeft="02:14:30"
          km="45.000 km"
          fuel="Benzin"
          gear="Otomatik"
          year="2021"
          currentBid="985.000 ₺"
          startingBid="950.000 ₺"
          onCardPress={() => router.push('/auction/1')}
          onBidPress={() => handleOpenBidModal({
            id: '1',
            image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=800&auto=format&fit=crop',
            title: '2021 Renault Megane',
            location: 'İstanbul',
            bidCount: 5,
            timeLeft: '02:14:30',
            currentBid: '₺985.000',
            status: 'none'
          })}
        />

        {/* Peugeot 3008 */}
        <FavoriteCard 
          id="2"
          image="https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800&auto=format&fit=crop"
          title="2020 Peugeot 3008"
          subtitle="1.5 BlueHDi Allure Dynamic"
          timeLeft="00:15:00"
          km="72.500 km"
          fuel="Dizel"
          gear="Otomatik"
          year="2020"
          currentBid="1.450.000 ₺"
          startingBid="1.300.000 ₺"
          onCardPress={() => router.push('/auction/2')}
          onBidPress={() => handleOpenBidModal({
            id: '2',
            image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800&auto=format&fit=crop',
            title: '2020 Peugeot 3008',
            location: 'İstanbul',
            bidCount: 12,
            timeLeft: '00:15:00',
            currentBid: '₺1.450.000',
            status: 'none'
          })}
        />

        <View className="h-10" />
        </ScrollView>
      </View>

      {/* Bid Modal */}
      <BidModal
        visible={bidModalVisible}
        onClose={() => setBidModalVisible(false)}
        auction={selectedAuction}
      />
    </SafeAreaView>
  );
}
