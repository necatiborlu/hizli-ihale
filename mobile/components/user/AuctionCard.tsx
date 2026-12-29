import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { MapPin, Gavel, Clock } from 'lucide-react-native';

export interface AuctionCardProps {
  id: string;
  image: string;
  title: string;
  location: string;
  bidCount: number;
  timeLeft: string;
  currentBid: string;
  status: 'active' | 'winning' | 'outbid' | 'won' | 'lost' | 'none' | 'highest' | 'surpassed';
  isPoint?: boolean;
  onBidPress?: () => void;
  onDetailPress?: () => void;
}

export default function AuctionCard({
  id,
  image,
  title,
  location,
  bidCount,
  timeLeft,
  currentBid,
  status,
  isPoint = false,
  onBidPress,
  onDetailPress,
}: AuctionCardProps) {
  // Determine badge styling based on status
  let badgeColor = 'bg-gray-100';
  let badgeText = '';
  let badgeTextColor = 'text-gray-600';

  if (status === 'highest') {
    badgeColor = 'bg-green-100';
    badgeText = 'En yüksek teklif sizde';
    badgeTextColor = 'text-green-700';
  } else if (status === 'surpassed') {
    badgeColor = 'bg-red-100';
    badgeText = 'Teklifiniz geçildi!';
    badgeTextColor = 'text-red-700';
  }

  return (
    <TouchableOpacity 
      className="bg-white rounded-3xl p-4 mb-4 shadow-sm border border-gray-100"
      activeOpacity={0.9}
      onPress={onDetailPress}
    >
      
      {/* Top Section */}
      <View className="flex-row mb-4">
        {/* Image Container */}
        <View className="w-32 h-24 rounded-2xl overflow-hidden relative">
          <Image source={{ uri: image }} className="w-full h-full" resizeMode="cover" />
          {/* Point Badge */}
          {isPoint && (
            <View className="absolute top-2 left-2 bg-red-600 px-2 py-0.5 rounded-md flex-row items-center z-20 shadow-sm">
              <View className="w-1.5 h-1.5 bg-white rounded-full mr-1" />
              <Text className="text-white text-[10px] font-bold">POINT</Text>
            </View>
          )}
        </View>

        {/* Info Container */}
        <View className="flex-1 pl-4 justify-center">
          <Text className="text-[15px] font-bold text-[#0a1628] leading-5 mb-2" numberOfLines={2}>
            {title}
          </Text>
          
          <View className="flex-row justify-between items-end">
            <View>
              <View className="flex-row items-center mb-1">
                <MapPin size={12} color="#6b7280" />
                <Text className="text-xs text-gray-500 ml-1.5">{location}</Text>
              </View>
              
              <View className="flex-row items-center mb-1">
                <Gavel size={12} color="#6b7280" />
                <Text className="text-xs text-gray-500 ml-1.5">{bidCount} Teklif</Text>
              </View>

              <View className="flex-row items-center">
                <Clock size={12} color="#dc2626" />
                <Text className="text-xs font-bold text-red-600 ml-1.5">{timeLeft}</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Divider */}
      <View className="h-[1px] bg-gray-100 mb-4" />

      {/* Bottom Section */}
      <View className="flex-row items-end justify-between">
        
        {/* Left: Status & Current Bid */}
        <View className="flex-1">
          {status !== 'none' && (
            <View className={`self-start px-2 py-1 rounded-md mb-2 ${badgeColor}`}>
              <Text className={`text-xs font-bold ${badgeTextColor}`}>{badgeText}</Text>
            </View>
          )}
          <Text className="text-[10px] text-gray-500 font-bold mb-0.5 tracking-wider">
            MEVCUT EN YÜKSEK TEKLİF
          </Text>
          <Text className="text-[22px] font-extrabold text-[#1c64f2]">{currentBid}</Text>
        </View>

        {/* Right: Buttons */}
        <View className="flex-row items-center ml-2 gap-2">
          <TouchableOpacity 
            className="bg-[#1c64f2] px-4 py-3 rounded-xl"
            onPress={onBidPress}
          >
            <Text className="text-white text-sm font-bold">Teklif Ver</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            className="bg-gray-100 px-4 py-3 rounded-xl"
            onPress={onDetailPress}
          >
            <Text className="text-gray-700 text-sm font-bold">Detay</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}
