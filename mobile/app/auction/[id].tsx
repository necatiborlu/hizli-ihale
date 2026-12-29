import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Star, MapPin, Clock, Info, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react-native';
import { useRouter as useExpoRouter, useLocalSearchParams as useExpoParams } from 'expo-router';
import BidModal from '../../components/user/BidModal';
import CarSkeleton, { DAMAGE_COLORS, DAMAGE_LABELS, DamageType, CarParts } from '../../components/auction/CarSkeleton';
import { AuctionData } from '../../types';

const IMAGES = [
  'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=400&auto=format&fit=crop',
];

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function AuctionDetailScreen() {
  const router = useExpoRouter();
  const { id } = useExpoParams();

  const [activeTab, setActiveTab] = useState<'hasar' | 'arac'>('hasar');
  const [bidModalVisible, setBidModalVisible] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  // Mock auction data for the bid modal
  const mockAuction = {
    id: typeof id === 'string' ? id : '102934',
    image: IMAGES[0],
    title: 'Opel Corsa Hatchback 1.3 CDTI Active',
    location: 'İstanbul Avrupa - Hızlı ihale',
    bidCount: 0,
    timeLeft: '23dk 36sn',
    currentBid: '₺533.000',
    status: 'none' as AuctionData['status'],
  };

  const AccordionItem = ({ title, children, defaultOpen = false }: { title: string, children: React.ReactNode, defaultOpen?: boolean }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    return (
      <View className="bg-white rounded-xl mb-4 overflow-hidden shadow-sm border border-gray-100">
        <TouchableOpacity 
          className="flex-row items-center justify-between p-4 bg-gray-50/50"
          onPress={() => setIsOpen(!isOpen)}
        >
          <Text className="text-base font-bold text-[#0a1628]">{title}</Text>
          {isOpen ? <ChevronUp size={20} color="#6b7280" /> : <ChevronDown size={20} color="#6b7280" />}
        </TouchableOpacity>
        {isOpen && (
          <View className="p-4 border-t border-gray-100 bg-white">
            {children}
          </View>
        )}
      </View>
    );
  };

  const InfoRow = ({ label, value }: { label: string, value: string }) => (
    <View className="flex-row items-center justify-between py-2 border-b border-gray-50 last:border-0">
      <Text className="text-sm text-gray-500">{label}</Text>
      <Text className="text-sm font-semibold text-[#0a1628]">{value}</Text>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-100">
        <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
          <ChevronLeft size={24} color="#0a1628" />
        </TouchableOpacity>
        <Text className="text-base font-bold text-[#1c64f2]">İhale Detayı</Text>
        <TouchableOpacity className="p-2 -mr-2">
          <Star size={22} color="#6b7280" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Main Image Carousel */}
        <View className="relative w-full h-64 bg-gray-900">
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
              setActiveImageIndex(index);
            }}
          >
            {IMAGES.map((img, idx) => (
              <View key={idx} style={{ width: SCREEN_WIDTH, height: 256 }}>
                <Image 
                  source={{ uri: img }}
                  className="w-full h-full opacity-90"
                  resizeMode="cover"
                />
              </View>
            ))}
          </ScrollView>
          <View className="absolute bottom-3 right-3 bg-black/60 rounded-lg px-2 py-1 pointer-events-none">
            <Text className="text-white text-xs font-bold">{activeImageIndex + 1}/{IMAGES.length}</Text>
          </View>
        </View>

        {/* Thumbnails */}
        <View className="flex-row p-2 gap-2 bg-gray-900">
          {IMAGES.map((img, idx) => (
            <TouchableOpacity 
              key={idx} 
              className={`w-16 h-12 rounded-lg border-2 ${activeImageIndex === idx ? 'border-[#1c64f2]' : 'border-transparent'} overflow-hidden`}
              onPress={() => {
                setActiveImageIndex(idx);
                scrollRef.current?.scrollTo({ x: idx * SCREEN_WIDTH, animated: true });
              }}
            >
              <Image source={{ uri: img }} className="w-full h-full" resizeMode="cover" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Vehicle Header Info */}
        <View className="p-4 bg-white">
          <Text className="text-xl font-extrabold text-[#0a1628] mb-1">Opel Corsa</Text>
          <Text className="text-sm text-gray-500 mb-4">Hatchback 1.3 CDTI Active</Text>
          
          <View className="flex-row justify-between items-end mb-4">
            <Text className="text-[26px] font-extrabold text-[#0a1628]">533.000 ₺</Text>
            <View className="items-end">
              <Text className="text-xs text-[#059669] font-bold">Kalan Süre</Text>
              <Text className="text-sm font-bold text-[#059669]">23dk 44sn</Text>
            </View>
          </View>

          <View className="flex-row items-center gap-2 mb-3 flex-wrap">
            <Text className="text-xs text-gray-600">2014</Text>
            <Text className="text-xs text-gray-300">•</Text>
            <Text className="text-xs text-gray-600">149.882 km</Text>
            <Text className="text-xs text-gray-300">•</Text>
            <Text className="text-xs text-gray-600">Manuel</Text>
            <Text className="text-xs text-gray-300">•</Text>
            <Text className="text-xs text-gray-600">Dizel</Text>
          </View>

          <View className="flex-row items-center">
            <MapPin size={14} color="#1c64f2" />
            <Text className="text-xs font-medium text-[#1c64f2] ml-1.5">İstanbul Avrupa - Hızlı ihale</Text>
          </View>
        </View>

        {/* Tabs */}
        <View className="flex-row border-b border-gray-200 mt-2">
          <TouchableOpacity 
            className={`flex-1 py-4 items-center border-b-2 ${activeTab === 'hasar' ? 'border-[#1c64f2]' : 'border-transparent'}`}
            onPress={() => setActiveTab('hasar')}
          >
            <Text className={`text-sm font-bold ${activeTab === 'hasar' ? 'text-[#1c64f2]' : 'text-gray-500'}`}>Hasar detayı</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            className={`flex-1 py-4 items-center border-b-2 ${activeTab === 'arac' ? 'border-[#1c64f2]' : 'border-transparent'}`}
            onPress={() => setActiveTab('arac')}
          >
            <Text className={`text-sm font-bold ${activeTab === 'arac' ? 'text-[#1c64f2]' : 'text-gray-500'}`}>Araç detayı</Text>
          </TouchableOpacity>
        </View>

        {/* Tab Content */}
        <View className="bg-gray-50/50 p-4">
          
          {activeTab === 'hasar' ? (
            <View>
              {/* Car Vector Component */}
              <View className="bg-white rounded-2xl p-6 mb-4 shadow-sm border border-gray-100 flex-row items-center justify-center">
                <View className="flex-1 mr-4">
                  {/* Mock damages for demonstration */}
                  <CarSkeleton 
                    damages={{ kaput: 'degisen', solOnCamurluk: 'boyali', tavan: 'orijinal' } as unknown as Record<CarParts, DamageType>} 
                    onPartPress={() => {}} 
                  />
                </View>
                <View className="ml-2 gap-3 justify-center">
                  {Object.entries(DAMAGE_LABELS).map(([key, label]) => (
                    <View key={key} className="flex-row items-center">
                      <View 
                        className="w-3 h-3 rounded-full mr-2" 
                        style={{ backgroundColor: DAMAGE_COLORS[key as Exclude<DamageType, null>] }} 
                      />
                      <Text className="text-xs text-gray-600 font-medium">{label}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View className="bg-white rounded-xl p-4 mb-4 border border-gray-100 flex-row items-start">
                <CheckCircle2 size={20} color="#059669" className="mr-3 mt-0.5" />
                <Text className="flex-1 text-sm text-gray-600 leading-5">Aracın satışını veya devrini engelleyen herhangi bir kısıtlama yoktur.</Text>
              </View>

              <AccordionItem title="Muayene Bilgisi" defaultOpen={true}>
                <InfoRow label="Muayene Bitiş Tarihi" value="09.12.2026" />
                <View className="bg-green-50 rounded-lg p-3 mt-3 flex-row items-start">
                  <CheckCircle2 size={16} color="#059669" className="mr-2 mt-0.5" />
                  <Text className="flex-1 text-xs text-green-700 leading-4">Aracın satışını veya devrini engelleyen herhangi bir kısıtlama yoktur.</Text>
                </View>
              </AccordionItem>

              <AccordionItem title="Tramer Hasar Kaydı" defaultOpen={true}>
                <Text className="text-xs text-gray-500 mb-4">Opel Corsa Hatchback 1.3 CDTI Active</Text>
                <View className="bg-gray-50 rounded-lg p-3 border border-gray-100 mb-2">
                  <View className="flex-row justify-between mb-1">
                    <Text className="text-sm font-bold text-[#0a1628]">ERP—Çarpışma</Text>
                    <Text className="text-xs text-gray-500">28.09.2016</Text>
                  </View>
                  <Text className="text-sm font-bold text-[#0a1628] mb-2">12.771,85 ₺</Text>
                  <Text className="text-xs font-semibold text-gray-700 mb-1">Tamir tutarı: 0</Text>
                  <Text className="text-xs text-gray-500 leading-4">Veritabanında bu kazayla ilgili herhangi bir bilgi bulamadık.</Text>
                </View>
              </AccordionItem>

              <View className="bg-white rounded-xl p-4 mb-4 border border-gray-100">
                <View className="flex-row items-center mb-4">
                  <Text className="text-base font-bold text-[#0a1628]">Ekspertiz Sonuç Görselleri</Text>
                </View>
                <Image 
                  source={{ uri: IMAGES[1] }} 
                  className="w-full h-40 rounded-lg"
                  resizeMode="cover"
                />
              </View>
            </View>
          ) : (
            <View>
              {/* Arac Detayi Content */}
              <AccordionItem title="Mekanik Rapor" defaultOpen={true}>
                <View className="gap-3">
                  <View className="bg-gray-50 rounded-lg p-3">
                    <Text className="text-xs font-bold text-[#0a1628] mb-1">Egzoz</Text>
                    <Text className="text-xs text-gray-600">Egzoz: Plastik</Text>
                  </View>
                  <View className="bg-gray-50 rounded-lg p-3">
                    <Text className="text-xs font-bold text-[#0a1628] mb-1">Süspansiyon</Text>
                    <Text className="text-xs text-gray-600">Ön Düzen: Sınırlı işlevli, kutu</Text>
                  </View>
                  <View className="bg-gray-50 rounded-lg p-3">
                    <Text className="text-xs font-bold text-[#0a1628] mb-1">Motor</Text>
                    <Text className="text-xs text-gray-600 leading-4">
                      Motor: Sesli / Gürültülü{'\n'}
                      Motor: Yağ sızıntısı{'\n'}
                      Turbo: Sesli / Gürültülü{'\n'}
                      Kayış ve Zincir Grubu: Kayış bölgesinde hafif ses mevcut.{'\n'}
                      Silindir kapak conta test: Kaçak yok
                    </Text>
                  </View>
                </View>
              </AccordionItem>

              <AccordionItem title="Araç Özelliği">
                <View className="flex-row flex-wrap gap-2">
                  <View className="w-[48%] bg-gray-50 rounded-lg p-3">
                    <Text className="text-[10px] text-gray-500 mb-1">Marka Adı</Text>
                    <Text className="text-xs font-bold text-[#0a1628]">Opel</Text>
                  </View>
                  <View className="w-[48%] bg-gray-50 rounded-lg p-3">
                    <Text className="text-[10px] text-gray-500 mb-1">Model Adı</Text>
                    <Text className="text-xs font-bold text-[#0a1628]">Corsa</Text>
                  </View>
                  <View className="w-full bg-gray-50 rounded-lg p-3">
                    <Text className="text-[10px] text-gray-500 mb-1">Donanım Seviyesi</Text>
                    <Text className="text-xs font-bold text-[#0a1628]">Hatchback 1.3 CDTI Active</Text>
                  </View>
                </View>
              </AccordionItem>

              <AccordionItem title="Araç Tanımları">
                <View className="gap-2">
                  <View className="bg-gray-50 rounded-lg p-3">
                    <Text className="text-[10px] text-gray-500 mb-1">Şasi Numarası</Text>
                    <Text className="text-xs font-bold text-[#0a1628]">W0L0SDLE5E4134729</Text>
                  </View>
                  <View className="bg-gray-50 rounded-lg p-3">
                    <Text className="text-[10px] text-gray-500 mb-1">Motor Numarası</Text>
                    <Text className="text-xs font-bold text-[#0a1628]">A13DTR454657</Text>
                  </View>
                </View>
              </AccordionItem>
              
              <AccordionItem title="Diğer Bilgiler">
                <View className="bg-gray-50 rounded-lg p-3">
                  <Text className="text-xs text-gray-600">İçerik buraya gelecek...</Text>
                </View>
              </AccordionItem>

              {/* Detaylar Section Moved to Bottom */}
              <AccordionItem title="Detaylar" defaultOpen={true}>
                <View className="flex-row flex-wrap gap-2">
                  <View className="w-full bg-gray-50 rounded-lg p-3">
                    <Text className="text-[10px] text-gray-500 mb-1">Kilometre</Text>
                    <Text className="text-xs font-bold text-[#0a1628]">149.882 km</Text>
                  </View>
                  <View className="w-full bg-gray-50 rounded-lg p-3">
                    <Text className="text-[10px] text-gray-500 mb-1">KDV Oranı</Text>
                    <Text className="text-xs font-bold text-[#0a1628]">Özel Matrah</Text>
                  </View>
                  <View className="w-full bg-gray-50 rounded-lg p-3">
                    <Text className="text-[10px] text-gray-500 mb-1">Yorum</Text>
                    <Text className="text-xs text-[#0a1628] leading-4">
                      Ön camda taş izleri mevcut, Araç genelinde çizik mevcut, Lastikler zayıf
                    </Text>
                  </View>
                </View>
              </AccordionItem>

            </View>
          )}

          {/* Padding for sticky footer */}
          <View className="h-24" />
        </View>
      </ScrollView>

      {/* Sticky Footer */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 pb-8 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <View className="flex-row justify-center items-center mb-3 gap-2">
          <Text className="text-xs font-bold text-gray-700">Bitiş:</Text>
          <View className="bg-blue-50 px-2 py-1 rounded">
            <Text className="text-xs font-bold text-[#1c64f2]">23 dk</Text>
          </View>
          <View className="bg-blue-50 px-2 py-1 rounded">
            <Text className="text-xs font-bold text-[#1c64f2]">36 sn</Text>
          </View>
        </View>
        
        <TouchableOpacity 
          className="bg-[#1c64f2] py-4 rounded-xl items-center justify-center"
          onPress={() => setBidModalVisible(true)}
        >
          <Text className="text-white font-bold text-base">Teklif Ver</Text>
        </TouchableOpacity>
      </View>

      <BidModal 
        visible={bidModalVisible}
        onClose={() => setBidModalVisible(false)}
        auction={mockAuction}
      />
    </SafeAreaView>
  );
}
