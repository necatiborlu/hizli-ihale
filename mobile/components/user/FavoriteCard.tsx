import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Heart, Clock, Gauge, Fuel, Settings, CalendarDays } from 'lucide-react-native';

export interface FavoriteCardProps {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  timeLeft: string;
  km: string;
  fuel: string;
  gear: string;
  year: string;
  currentBid: string;
  startingBid: string;
  onBidPress?: () => void;
  onHeartPress?: () => void;
  onCardPress?: () => void;
}

export default function FavoriteCard({
  id,
  image,
  title,
  subtitle,
  timeLeft,
  km,
  fuel,
  gear,
  year,
  currentBid,
  startingBid,
  onBidPress,
  onHeartPress,
  onCardPress,
}: FavoriteCardProps) {
  return (
    <TouchableOpacity 
      activeOpacity={0.95} 
      onPress={onCardPress}
      className="bg-white rounded-2xl mb-5 overflow-hidden shadow-sm border border-gray-100"
    >
      
      {/* Image Section */}
      <View className="h-[200px] relative bg-gray-100">
        <Image source={{ uri: image }} className="w-full h-full" resizeMode="cover" />
        
        {/* Heart Icon (Top Right) */}
        <TouchableOpacity 
          className="absolute top-3 right-3 bg-white w-[38px] h-[38px] rounded-full items-center justify-center shadow-sm"
          onPress={onHeartPress}
        >
          <Heart size={20} fill="#1c64f2" color="#1c64f2" />
        </TouchableOpacity>

        {/* Time Left Badge (Bottom Left) */}
        <View className="absolute bottom-3 left-3 bg-white px-3 py-1.5 rounded-full flex-row items-center shadow-sm">
          <Clock size={14} color="#1c64f2" />
          <Text className="text-[#1c64f2] text-xs font-bold ml-1.5">
            {timeLeft}
          </Text>
        </View>
      </View>

      {/* Content Section */}
      <View className="p-4">
        
        {/* Title & Subtitle */}
        <Text className="text-[18px] font-bold text-[#0a1628] leading-6">{title}</Text>
        <Text className="text-[13px] text-gray-500 mt-1 mb-4">{subtitle}</Text>

        {/* 4-Grid Details Box */}
        <View className="bg-[#f8f9fa] rounded-xl p-4 flex-row flex-wrap mb-5">
          <View className="w-1/2 flex-row items-center mb-3">
            <Gauge size={14} color="#9ca3af" />
            <Text className="text-[#4b5563] text-[13px] ml-2">{km}</Text>
          </View>
          <View className="w-1/2 flex-row items-center mb-3">
            <Fuel size={14} color="#9ca3af" />
            <Text className="text-[#4b5563] text-[13px] ml-2">{fuel}</Text>
          </View>
          <View className="w-1/2 flex-row items-center">
            <Settings size={14} color="#9ca3af" />
            <Text className="text-[#4b5563] text-[13px] ml-2">{gear}</Text>
          </View>
          <View className="w-1/2 flex-row items-center">
            <CalendarDays size={14} color="#9ca3af" />
            <Text className="text-[#4b5563] text-[13px] ml-2">{year}</Text>
          </View>
        </View>

        {/* Price Section */}
        <View className="flex-row justify-between items-end mb-5">
          <View>
            <Text className="text-[10px] text-gray-500 font-bold mb-1 uppercase tracking-wider">Güncel Teklif</Text>
            <Text className="text-[22px] font-extrabold text-[#1c64f2]">
              {currentBid}
            </Text>
          </View>
          
          <View className="items-end">
            <Text className="text-[10px] text-gray-500 font-bold mb-1.5 uppercase tracking-wider">Başlangıç</Text>
            <Text className="text-[14px] font-medium text-gray-600">
              {startingBid}
            </Text>
          </View>
        </View>

        {/* Button */}
        <TouchableOpacity 
          className="w-full bg-[#1c64f2] rounded-xl py-3.5 items-center justify-center"
          onPress={onBidPress}
        >
          <Text className="text-white text-base font-bold">Teklif Ver</Text>
        </TouchableOpacity>

      </View>
    </TouchableOpacity>
  );
}
