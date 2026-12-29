import BottomTabBar from '../components/BottomTabBar';
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView, 
  Alert 
} from 'react-native';
import { 
  TrendingUp, 
  Wallet, 
  BellRing, 
  MoreVertical, 
  Download, 
  AlertTriangle,
  ChevronRight,
  ArrowRight
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Transaction, ClosedAuction } from '../types';

const MOCK_BALANCES = [
  { id: '1', initials: 'AA', name: 'Aksoy Otomotiv', balance: '50.000', isLow: false },
  { id: '2', initials: 'YK', name: 'Yıldız Kardeşler', balance: '5.000', isLow: true },
  { id: '3', initials: 'BG', name: 'Bolu Galeri', balance: '75.000', isLow: false },
  { id: '4', initials: 'EO', name: 'Erenler Otomotiv', balance: '120.000', isLow: false },
  { id: '5', initials: 'MÖ', name: 'Mavi Oto', balance: '15.000', isLow: true },
];

const MOCK_TRANSACTIONS = [
  {
    id: 'AU-8821',
    vehicle: '2021 BMW 320i',
    winner: 'Aksoy Otomotiv',
    price: '2.450.000 ₺',
    status: 'Ödendi'
  },
  {
    id: 'AU-8822',
    vehicle: '2022 Mercedes C200',
    winner: 'Mavi Oto',
    price: '3.100.000 ₺',
    status: 'Devir Bekliyor'
  },
  {
    id: 'AU-8823',
    vehicle: '2020 Audi A4',
    winner: 'Yıldız Kardeşler',
    price: '1.850.000 ₺',
    status: 'İptal'
  },
  {
    id: 'AU-8824',
    vehicle: '2023 Tesla Model Y',
    winner: 'Erenler Otomotiv',
    price: '2.900.000 ₺',
    status: 'Ödendi'
  },
  {
    id: 'AU-8825',
    vehicle: '2019 Volvo XC60',
    winner: 'Bolu Galeri',
    price: '2.100.000 ₺',
    status: 'Devir Bekliyor'
  }
];

export default function Finance() {
  const router = useRouter();
  const [transactions, setTransactions] = useState(MOCK_TRANSACTIONS);

  const handleExport = () => {
    Alert.alert("Dışa Aktar", "Kapanan ihaleler raporu e-posta adresinize (Excel formatında) gönderilecektir.", [
      { text: "Vazgeç", style: "cancel" },
      { text: "Gönder", onPress: () => console.log('Exported') }
    ]);
  };

  const handleAlertAction = (action: string) => {
    Alert.alert(
      action === 'harekete_gec' ? "Harekete Geç" : "Hatırlat",
      "Bakiyesi yetersiz olan 3 galericiye sistem üzerinden otomatik SMS ve e-posta bildirimi gönderilecek. Onaylıyor musunuz?",
      [
        { text: "İptal", style: "cancel" },
        { text: "Onayla ve Gönder", onPress: () => console.log('Bildirim gönderildi') }
      ]
    );
  };

  const handleTransactionOptions = (tx: ClosedAuction) => {
    Alert.alert(
      "İşlem Seçenekleri",
      `${tx.vehicle} - ${tx.winner}`,
      [
        { text: "Dekont Yükle/Görüntüle", onPress: () => console.log('Dekont') },
        { 
          text: "Devri Onayla", 
          onPress: () => {
            setTransactions(prev => prev.map(t => t.id === tx.id ? { ...t, status: 'Devredildi' } : t));
            Alert.alert("Başarılı", "Araç devri onaylandı.");
          } 
        },
        { 
          text: "İşlemi İptal Et", 
          style: "destructive", 
          onPress: () => {
            setTransactions(prev => prev.map(t => t.id === tx.id ? { ...t, status: 'İptal' } : t));
          } 
        },
        { text: "Vazgeç", style: "cancel" }
      ]
    );
  };

  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'Ödendi': return { bg: 'bg-green-100', text: 'text-green-700' };
      case 'Devredildi': return { bg: 'bg-green-100', text: 'text-green-700' };
      case 'Devir Bekliyor': return { bg: 'bg-orange-100', text: 'text-orange-700' };
      case 'İptal': return { bg: 'bg-red-100', text: 'text-red-700' };
      default: return { bg: 'bg-gray-100', text: 'text-gray-700' };
    }
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="bg-[#f8f9fb] flex-1">
      {/* Header */}
      <View className="bg-white border-b border-gray-200">
        <View className="flex-row items-center p-4 pb-3">
          <View>
            <Text className="text-[#0a1628] font-bold text-2xl">Finans ve Operasyon</Text>
            <Text className="text-gray-500 text-sm mt-0.5">Gelir, bakiye ve işlem takibi</Text>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        
        {/* 1. Özet Kartları (Top Metrics) */}
        <View className="flex-row gap-3 mb-5">
          {/* Günlük Gelir */}
          <View className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <View className="flex-row justify-between items-start mb-3">
              <View className="w-10 h-10 bg-blue-50 rounded-xl items-center justify-center">
                <TrendingUp size={20} color="#003366" />
              </View>
              <View className="bg-green-50 px-2 py-1 rounded-md">
                <Text className="text-green-600 font-bold text-xs">↑ %12.5</Text>
              </View>
            </View>
            <Text className="text-gray-500 text-xs font-semibold tracking-wider mb-1">GÜNLÜK GELİR</Text>
            <Text className="text-2xl font-bold text-gray-900">₺428.500</Text>
          </View>

          {/* Toplam Teminat */}
          <View className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <View className="flex-row justify-between items-start mb-3">
              <View className="w-10 h-10 bg-indigo-50 rounded-xl items-center justify-center">
                <Wallet size={20} color="#4f46e5" />
              </View>
              <View className="bg-green-50 px-2 py-1 rounded-md">
                <Text className="text-green-600 font-bold text-xs">↑ %4.2</Text>
              </View>
            </View>
            <Text className="text-gray-500 text-xs font-semibold tracking-wider mb-1">TOPLAM TEMİNAT</Text>
            <Text className="text-2xl font-bold text-gray-900">₺2.1M</Text>
          </View>
        </View>

        {/* 2. Operasyonel Uyarılar */}
        <View className="bg-red-50 rounded-2xl p-4 mb-5 border border-red-100">
          <View className="flex-row items-start gap-3 mb-3">
            <View className="w-10 h-10 bg-red-100 rounded-full items-center justify-center mt-1">
              <BellRing size={20} color="#dc2626" />
            </View>
            <View className="flex-1">
              <Text className="text-red-900 font-bold text-base mb-1">Operasyonel Uyarılar</Text>
              <Text className="text-red-700 text-sm leading-5">
                Bakiye limitinin altına düşen <Text className="font-bold">3 adet</Text> galerici bulunmaktadır. Lütfen teminat kontrolü yapınız.
              </Text>
            </View>
          </View>
          <View className="flex-row gap-3 mt-1 ml-13 pl-13">
            <TouchableOpacity 
              className="flex-1 bg-red-600 py-2.5 rounded-xl items-center"
              onPress={() => handleAlertAction('harekete_gec')}
            >
              <Text className="text-white font-bold text-sm">Harekete Geç</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              className="flex-1 bg-white border border-red-200 py-2.5 rounded-xl items-center shadow-sm"
              onPress={() => handleAlertAction('hatirlat')}
            >
              <Text className="text-red-600 font-bold text-sm">Hatırlat</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 3. Teminat Kontrolü (Galerici Bakiyeleri) */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-3 px-1">
            <Text className="text-base font-bold text-gray-900">Teminat Kontrolü</Text>
            <TouchableOpacity>
              <Text className="text-[#003366] font-bold text-sm">Tümünü Gör</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="pb-2">
            {MOCK_BALANCES.map((dealer) => (
              <View key={dealer.id} className="bg-white border border-gray-100 rounded-2xl p-4 mr-3 shadow-sm w-44">
                <View className="flex-row items-center gap-3 mb-3">
                  <View className={`w-10 h-10 rounded-full items-center justify-center ${dealer.isLow ? 'bg-red-50' : 'bg-blue-50'}`}>
                    <Text className={`font-bold ${dealer.isLow ? 'text-red-600' : 'text-[#003366]'}`}>{dealer.initials}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="font-bold text-gray-900 text-sm" numberOfLines={1}>{dealer.name}</Text>
                  </View>
                </View>
                <Text className="text-xs text-gray-500 font-medium mb-0.5">Mevcut Bakiye</Text>
                <Text className={`text-lg font-bold ${dealer.isLow ? 'text-red-600' : 'text-gray-900'}`}>
                  ₺{dealer.balance}
                </Text>
                {dealer.isLow && (
                  <View className="flex-row items-center gap-1 mt-1.5 bg-red-50 self-start px-2 py-0.5 rounded-md">
                    <AlertTriangle size={10} color="#dc2626" />
                    <Text className="text-[10px] font-bold text-red-600">Kritik Bakiye</Text>
                  </View>
                )}
              </View>
            ))}
          </ScrollView>
        </View>

        {/* 4. Kapanan İhaleler (İşlemler) */}
        <View className="mb-4">
          <View className="flex-row justify-between items-center mb-3 px-1">
            <Text className="text-base font-bold text-gray-900">Kapanan İhaleler</Text>
            <TouchableOpacity 
              className="flex-row items-center gap-1 bg-[#003366] px-3 py-1.5 rounded-lg"
              onPress={handleExport}
            >
              <Download size={14} color="#ffffff" />
              <Text className="text-white font-bold text-xs">Dışa Aktar</Text>
            </TouchableOpacity>
          </View>

          <View className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden mb-8">
            {transactions.map((tx: ClosedAuction, index: number) => {
              const statusStyle = getStatusStyle(tx.status);
              return (
                <View 
                  key={tx.id} 
                  className={`flex-row items-center justify-between p-4 ${index !== transactions.length - 1 ? 'border-b border-gray-100' : ''}`}
                >
                  <View className="flex-1">
                    <Text className="font-bold text-gray-900 text-sm mb-0.5" numberOfLines={1}>{tx.vehicle}</Text>
                    <View className="flex-row items-center gap-2">
                      <Text className="text-xs font-medium text-gray-500">#{tx.id}</Text>
                      <View className="w-1 h-1 rounded-full bg-gray-300" />
                      <Text className="text-xs font-bold text-[#003366]">{tx.winner}</Text>
                    </View>
                    <Text className="text-sm font-bold text-gray-900 mt-2">{tx.price}</Text>
                  </View>

                  <View className="items-end gap-2 ml-2">
                    <View className={`px-2.5 py-1 rounded-md ${statusStyle.bg}`}>
                      <Text className={`text-[10px] font-bold ${statusStyle.text}`}>{tx.status}</Text>
                    </View>
                    <TouchableOpacity 
                      className="p-1.5 bg-gray-50 rounded-lg border border-gray-200 mt-1"
                      onPress={() => handleTransactionOptions(tx)}
                    >
                      <MoreVertical size={16} color="#6b7280" />
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

      </ScrollView>

      <BottomTabBar />
    </SafeAreaView>
  );
}
