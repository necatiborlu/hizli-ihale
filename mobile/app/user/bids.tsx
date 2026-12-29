import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams, useFocusEffect } from 'expo-router';
import BidHistoryCard from '../../components/user/BidHistoryCard';
import BidModal from '../../components/user/BidModal';
import { AuctionCardProps } from '../../components/user/AuctionCard';
import { AuctionData } from '../../types';
import { ChevronLeft } from 'lucide-react-native';

import { StatusBar } from 'expo-status-bar';

export default function BidsScreen() {
  const [activeTab, setActiveTab] = useState<'bids' | 'purchases'>('bids');
  const [bidModalVisible, setBidModalVisible] = useState(false);
  const [selectedAuction, setSelectedAuction] = useState<AuctionCardProps | null>(null);
  const router = useRouter();
  const params = useLocalSearchParams();

  const [openedFrom, setOpenedFrom] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      if (params.tab === 'purchases') {
        setActiveTab('purchases');
        if (params.from === 'profile') setOpenedFrom('profile');
        router.setParams({ tab: '', from: '' }); // clear the param after consuming
      }
    }, [params.tab, params.from])
  );

  const handleBack = () => {
    setOpenedFrom(null);
    router.replace('/user/profile');
  };

  const handleOpenBidModal = (auctionData: AuctionData) => {
    setSelectedAuction(auctionData);
    setBidModalVisible(true);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="dark" />
      
      {/* Header */}
      <View className="px-6 pt-2 pb-4 bg-white flex-row items-center justify-center relative">
        {openedFrom === 'profile' && (
          <TouchableOpacity onPress={handleBack} className="absolute left-6 top-2 z-10 w-10 h-10 items-center justify-center -ml-4">
            <ChevronLeft size={24} color="#0a1628" />
          </TouchableOpacity>
        )}
        <Text className="text-2xl font-bold text-[#0a1628] text-center">Tekliflerim</Text>
      </View>

      {/* Top Tabs */}
      <View className="bg-white px-4 pb-4 border-b border-gray-100">
        <View className="flex-row gap-3">
          <TouchableOpacity 
            onPress={() => setActiveTab('bids')}
            className={`flex-1 py-2.5 rounded-full items-center justify-center ${activeTab === 'bids' ? 'bg-[#1c64f2]' : 'bg-gray-100'}`}
          >
            <Text className={`text-sm font-bold ${activeTab === 'bids' ? 'text-white' : 'text-gray-600'}`}>
              Tekliflerim
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={() => setActiveTab('purchases')}
            className={`flex-1 py-2.5 rounded-full items-center justify-center ${activeTab === 'purchases' ? 'bg-[#1c64f2]' : 'bg-gray-100'}`}
          >
            <Text className={`text-sm font-bold ${activeTab === 'purchases' ? 'text-white' : 'text-gray-600'}`}>
              Satın Aldıklarım
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <View className="flex-1 bg-[#f4f6f9]">
        <ScrollView className="flex-1 px-4 pt-5" showsVerticalScrollIndicator={false}>
          {activeTab === 'bids' ? (
            <>
              {/* LİDER - Golf */}
              <BidHistoryCard 
                id="1"
                image="https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?q=80&w=800&auto=format&fit=crop"
                isPopular={true}
                timeLeft="01:45:00"
                timeLeftColor="red"
                title="2020 Volkswagen Golf 1.5 TSI Life"
                location="Şişli, İstanbul"
                km="45.000 km"
                gear="Otomatik"
                currentBid="₺920.000"
                status="leading"
                onCardPress={() => router.push('/auction/1')}
                onDetailPress={() => router.push('/auction/1')}
                onIncreaseBidPress={() => handleOpenBidModal({
                  id: '1',
                  image: 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?q=80&w=800&auto=format&fit=crop',
                  title: '2020 Volkswagen Golf 1.5 TSI Life',
                  location: 'Şişli, İstanbul',
                  bidCount: 5,
                  timeLeft: '01:45:00',
                  currentBid: '₺920.000',
                  status: 'none'
                })}
              />

              {/* GEÇİLDİ - BMW */}
              <BidHistoryCard 
                id="2"
                image="https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=800&auto=format&fit=crop"
                isPopular={false}
                timeLeft="00:15:30"
                timeLeftColor="black"
                title="2018 BMW 320i M Sport"
                location="Kadıköy, İstanbul"
                km="82.000 km"
                gear="Otomatik"
                currentBid="₺1.450.000"
                status="surpassed"
                onCardPress={() => router.push('/auction/2')}
                onNewBidPress={() => handleOpenBidModal({
                  id: '2',
                  image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=800&auto=format&fit=crop',
                  title: '2018 BMW 320i M Sport',
                  location: 'Kadıköy, İstanbul',
                  bidCount: 12,
                  timeLeft: '00:15:30',
                  currentBid: '₺1.450.000',
                  status: 'none'
                })}
              />
              
              <View className="h-10" />
            </>
          ) : (
            <>
              {/* KAZANILDI - Mercedes */}
              <BidHistoryCard 
                id="3"
                image="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800&auto=format&fit=crop"
                isPopular={false}
                timeLeft="İhale Bitti"
                timeLeftColor="black"
                title="2021 Mercedes-Benz C200 4MATIC"
                location="Beşiktaş, İstanbul"
                km="15.000 km"
                gear="Otomatik"
                currentBid="₺2.150.000"
                status="won"
                onCardPress={() => router.push('/auction/3')}
              />
              <View className="h-10" />
            </>
          )}
        </ScrollView>
      </View>

      <BidModal
        visible={bidModalVisible}
        onClose={() => setBidModalVisible(false)}
        auction={selectedAuction}
      />
    </SafeAreaView>
  );
}
