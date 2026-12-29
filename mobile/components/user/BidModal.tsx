import React, { useState, useEffect } from 'react';
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback, TextInput, Image, Alert, Keyboard, KeyboardAvoidingView, Platform } from 'react-native';
import { X, Gavel, Lock, Check } from 'lucide-react-native';
import { AuctionCardProps } from './AuctionCard';

interface BidModalProps {
  visible: boolean;
  onClose: () => void;
  auction: AuctionCardProps | null;
}

export default function BidModal({ visible, onClose, auction }: BidModalProps) {
  const [bidAmount, setBidAmount] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const MIN_INCREMENT = 1000;

  const formatNumber = (val: string) => {
    const num = val.replace(/\D/g, '');
    if (!num) return '';
    return num.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  useEffect(() => {
    if (visible && auction) {
      // Sadece modal ilk açıldığında varsayılan değeri set et.
      const currentNumeric = Number(auction.currentBid.replace(/\D/g, ''));
      const initialBid = currentNumeric + MIN_INCREMENT;
      setBidAmount(formatNumber(initialBid.toString()));
      setAcceptedTerms(false);
    }
  }, [visible]);

  const handleIncrement = (amount: number) => {
    if (!bidAmount) return;
    const current = parseInt(bidAmount.replace(/\./g, ''), 10);
    if (!isNaN(current)) {
      setBidAmount(formatNumber((current + amount).toString()));
    }
  };

  const handleBidChange = (text: string) => {
    // Harf ve noktalama işaretlerini atıp sadece rakamları sayıyoruz
    const rawDigits = text.replace(/\D/g, '');
    
    // Sadece rakam uzunluğu 12 veya daha az ise izin ver
    if (rawDigits.length <= 12) {
      setBidAmount(formatNumber(text));
    }
  };

  const currentBidNumeric = auction ? Number(auction.currentBid.replace(/\D/g, '')) : 0;
  const minAllowedBid = currentBidNumeric + MIN_INCREMENT;
  const currentInputNumeric = parseInt(bidAmount.replace(/\./g, ''), 10) || 0;
  const isBidValid = currentInputNumeric >= minAllowedBid;

  const handleSubmit = () => {
    if (!isBidValid) {
      Alert.alert(
        "Uyarı",
        "Minimum teklif verilecek fiyat 1.000 TL'dir. Lütfen geçerli bir teklif giriniz.",
        [{ text: "Tamam", style: "default" }]
      );
      return;
    }

    // Burada ileride Backend'e teklif gönderme API isteği yapılacak
    // Şimdilik işlemi simüle edip popup'ı kapatıyoruz
    onClose();
  };

  if (!auction) return null;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        className="flex-1 bg-black/50 justify-end" 
        activeOpacity={1} 
        onPress={onClose}
      >
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View className="bg-white rounded-t-[32px] pt-6 pb-8 px-6">
            
            {/* Header */}
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-xl font-bold text-[#0a1628]">Teklif Ver</Text>
              <TouchableOpacity onPress={onClose} className="p-2 -mr-2">
                <X size={24} color="#0a1628" />
              </TouchableOpacity>
            </View>

            {/* Vehicle Info Card */}
            <View className="bg-blue-50/50 rounded-2xl p-4 flex-row items-center mb-6 border border-blue-100">
              <Image 
                source={{ uri: auction.image }} 
                className="w-16 h-12 rounded-lg mr-4"
              />
              <View className="flex-1">
                <Text className="text-xs font-bold text-gray-500 mb-0.5">İLAN NO: {auction.id}</Text>
                <Text className="text-sm font-bold text-[#0a1628]" numberOfLines={2}>
                  {auction.title}
                </Text>
              </View>
            </View>

            {/* Price Info Card */}
            <View className="border border-gray-200 rounded-2xl p-5 mb-6">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-sm text-gray-500 font-medium">Güncel En Yüksek Teklif</Text>
                <Text className="text-xl font-extrabold text-[#1c64f2]">{auction.currentBid}</Text>
              </View>
              <View className="h-[1px] bg-gray-100 mb-4" />
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-gray-500 font-medium">Minimum Artış</Text>
                <Text className="text-sm font-bold text-[#0a1628]">₺{MIN_INCREMENT.toLocaleString('tr-TR')}</Text>
              </View>
            </View>

            {/* Bid Input */}
            <Text className="text-sm font-bold text-[#0a1628] mb-3">Teklifiniz</Text>
            <View className={`flex-row items-center border rounded-2xl px-5 py-4 mb-2 ${!isBidValid && bidAmount !== '' ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}>
              <Text className={`text-lg font-bold mr-2 ${!isBidValid && bidAmount !== '' ? 'text-red-500' : 'text-gray-500'}`}>₺</Text>
              <TextInput
                className={`flex-1 text-2xl font-bold ${!isBidValid && bidAmount !== '' ? 'text-red-600' : 'text-[#0a1628]'}`}
                keyboardType="numeric"
                value={bidAmount}
                onChangeText={handleBidChange}
                clearButtonMode="always"
              />
            </View>
            
            {/* Validation Error Message */}
            {!isBidValid && bidAmount !== '' && (
              <Text className="text-red-500 text-xs font-bold mb-4 ml-1">
                Teklifiniz en az ₺{formatNumber(minAllowedBid.toString())} olmalıdır.
              </Text>
            )}
            {/* Spacing if no error */}
            {(isBidValid || bidAmount === '') && <View className="h-4 mb-4" />}

            {/* Quick Increments */}
            <View className="flex-row gap-3 mb-6">
              {[1000, 5000, 10000].map((amount) => (
                <TouchableOpacity 
                  key={amount}
                  onPress={() => handleIncrement(amount)}
                  className="flex-1 bg-blue-50 border border-blue-200 py-3 rounded-xl items-center"
                >
                  <Text className="text-[#1c64f2] font-bold text-sm">
                    + {amount.toLocaleString('tr-TR')}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Terms Checkbox */}
            <View className="flex-row items-start mb-6 px-1">
              <TouchableOpacity 
                onPress={() => setAcceptedTerms(!acceptedTerms)}
                className={`w-6 h-6 rounded border items-center justify-center mr-3 mt-0.5 ${acceptedTerms ? 'bg-[#1c64f2] border-[#1c64f2]' : 'border-gray-300 bg-white'}`}
              >
                {acceptedTerms && <Check size={14} color="white" />}
              </TouchableOpacity>
              <Text className="flex-1 text-sm text-gray-500 leading-5">
                <Text className="text-[#1c64f2]">İhale katılım şartlarını</Text> ve <Text className="text-[#1c64f2]">cayma bedeli sözleşmesini</Text> okudum, kabul ediyorum.
              </Text>
            </View>

            {/* Submit Button */}
            <TouchableOpacity 
              className={`py-4 rounded-xl flex-row items-center justify-center mb-4 ${acceptedTerms ? 'bg-[#1c64f2]' : 'bg-gray-300'}`}
              disabled={!acceptedTerms}
              onPress={handleSubmit}
            >
              <Gavel size={20} color="white" />
              <Text className="text-white font-bold text-base ml-2">Teklifi Onayla</Text>
            </TouchableOpacity>

            {/* Footer */}
            <View className="flex-row items-center justify-center gap-1.5">
              <Lock size={14} color="#6b7280" />
              <Text className="text-xs font-bold text-gray-500">Güvenli Ödeme Altyapısı</Text>
            </View>

          </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </TouchableOpacity>
    </Modal>
  );
}
