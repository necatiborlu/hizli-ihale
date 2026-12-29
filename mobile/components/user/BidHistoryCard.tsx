import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { MapPin, Clock, Flame, CheckCircle2, AlertTriangle, Gavel } from 'lucide-react-native';

export interface BidHistoryCardProps {
  id: string;
  image: string;
  isPopular?: boolean;
  timeLeft: string;
  timeLeftColor?: 'red' | 'black';
  title: string;
  location: string;
  km: string;
  gear: string;
  currentBid: string;
  status: 'leading' | 'surpassed' | 'won';
  onDetailPress?: () => void;
  onIncreaseBidPress?: () => void;
  onNewBidPress?: () => void;
  onCardPress?: () => void;
}

export default function BidHistoryCard({
  id,
  image,
  isPopular = false,
  timeLeft,
  timeLeftColor = 'black',
  title,
  location,
  km,
  gear,
  currentBid,
  status,
  onDetailPress,
  onIncreaseBidPress,
  onNewBidPress,
  onCardPress,
}: BidHistoryCardProps) {
  const isLeading = status === 'leading';
  const isWon = status === 'won';

  return (
    <TouchableOpacity 
      activeOpacity={0.95} 
      onPress={onCardPress}
      className="bg-white rounded-[20px] mb-5 overflow-hidden shadow-sm border border-gray-100"
    >
      
      {/* Image Section */}
      <View className="h-44 relative bg-gray-200">
        <Image source={{ uri: image }} className="w-full h-full" resizeMode="cover" />
        
        {/* Popular Badge (Top Left) */}
        {isPopular && (
          <View className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1.5 rounded-xl flex-row items-center shadow-sm">
            <Flame size={14} color="#1c64f2" />
            <Text className="text-[#1c64f2] text-xs font-bold ml-1">Popüler</Text>
          </View>
        )}

        {/* Time Left Badge (Bottom Right) */}
        <View className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl flex-row items-center shadow-sm">
          <Clock size={14} color={timeLeftColor === 'red' ? '#dc2626' : '#374151'} />
          <Text className={`text-sm font-bold ml-1.5 ${timeLeftColor === 'red' ? 'text-red-600' : 'text-gray-700'}`}>
            {timeLeft}
          </Text>
        </View>
      </View>

      {/* Content Section */}
      <View className="p-4">
        
        {/* Title & Subtitle */}
        <Text className="text-[17px] font-bold text-[#0a1628] leading-6 mb-1.5" numberOfLines={2}>
          {title}
        </Text>
        <View className="flex-row items-center mb-5">
          <MapPin size={14} color="#6b7280" />
          <Text className="text-sm text-gray-500 ml-1">{location}</Text>
          <Text className="text-gray-300 mx-1.5">•</Text>
          <Text className="text-sm text-gray-500">{km}</Text>
          <Text className="text-gray-300 mx-1.5">•</Text>
          <Text className="text-sm text-gray-500">{gear}</Text>
        </View>

        {/* Status Section */}
        <View className="flex-row justify-between items-end mb-5">
          <View>
            <Text className="text-xs text-gray-500 font-medium mb-1">{isWon ? 'Satın Alma Bedeli' : 'Mevcut En Yüksek'}</Text>
            {!isWon && <Text className="text-xs text-gray-500 font-medium mb-1">Teklif</Text>}
            <Text className={`text-2xl font-extrabold ${isLeading || isWon ? 'text-[#1c64f2]' : 'text-[#374151]'}`}>
              {currentBid}
            </Text>
          </View>

          <View className="items-end">
            <View className={`px-2 py-1 rounded-md mb-1.5 border flex-row items-center ${isWon ? 'bg-yellow-50 border-yellow-200' : isLeading ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-orange-200'}`}>
              {isWon ? (
                <>
                  <CheckCircle2 size={12} color="#ca8a04" />
                  <Text className="text-[10px] font-bold text-yellow-600 ml-1 uppercase tracking-wider">KAZANILDI</Text>
                </>
              ) : isLeading ? (
                <>
                  <CheckCircle2 size={12} color="#16a34a" />
                  <Text className="text-[10px] font-bold text-green-700 ml-1 uppercase tracking-wider">LİDER</Text>
                </>
              ) : (
                <>
                  <AlertTriangle size={12} color="#ea580c" />
                  <Text className="text-[10px] font-bold text-orange-600 ml-1 uppercase tracking-wider">GEÇİLDİ</Text>
                </>
              )}
            </View>
            <Text className={`text-xs font-bold ${isWon ? 'text-yellow-600' : isLeading ? 'text-green-700' : 'text-orange-600'}`}>
              {isWon ? 'Araç sizin oldu' : isLeading ? 'En yüksek teklif sizde' : 'Teklifiniz geride kaldı'}
            </Text>
          </View>
        </View>

        {/* Buttons Section */}
        {!isWon && (
          isLeading ? (
            <View className="flex-row gap-3">
              <TouchableOpacity 
                className="flex-1 bg-white border border-[#1c64f2] rounded-xl py-3 items-center justify-center"
                onPress={onDetailPress}
              >
                <Text className="text-[#1c64f2] text-sm font-bold">Detaya Git</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                className="flex-1 bg-[#1c64f2] rounded-xl py-3 flex-row items-center justify-center"
                onPress={onIncreaseBidPress}
              >
                <Gavel size={16} color="white" />
                <Text className="text-white text-sm font-bold ml-1.5">Teklifi Artır</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity 
              className="w-full bg-[#3b82f6] rounded-xl py-3.5 items-center justify-center"
              onPress={onNewBidPress}
            >
              <Text className="text-white text-sm font-bold">Yeni Teklif Ver</Text>
            </TouchableOpacity>
          )
        )}

      </View>
    </TouchableOpacity>
  );
}
