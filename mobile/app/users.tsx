import BottomTabBar from '../components/BottomTabBar';
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,

  TextInput,
  Alert
} from 'react-native';
import { Search, CheckCircle2, XCircle, Edit3, ArrowLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

// MOCK DATA based on user's image
const MOCK_PENDING_USERS = [
  {
    id: '1',
    companyName: 'Özkan Otomotiv Ltd. Şti.',
    location: 'İstanbul / Kadıköy',
    taxNo: '6520348911',
    email: 'ahmet@example.com',
    phone: '+90 555 000 00 00',
    status: 'BEKLEMEDE'
  },
  {
    id: '2',
    companyName: 'Güneş Galeri A.Ş.',
    location: 'Ankara / Çankaya',
    taxNo: '1229003456',
    email: 'info@example.com',
    phone: '+90 555 000 00 00',
    status: 'BEKLEMEDE'
  },
  {
    id: '3',
    companyName: 'Ege Motors',
    location: 'İzmir / Bornova',
    taxNo: '9988112233',
    email: 'caner@example.com',
    phone: '+90 555 000 00 00',
    status: 'BEKLEMEDE'
  }
];

const MOCK_ACTIVE_USERS = [
  {
    id: '4',
    companyName: 'Yıldız Premium Cars',
    location: 'Bursa / Nilüfer',
    taxNo: '4455667788',
    email: 'yildiz@example.com',
    phone: '+90 555 000 00 00',
    status: 'AKTİF'
  }
];

export default function Users() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'pending' | 'active'>('pending');
  const [searchQuery, setSearchQuery] = useState('');

  const currentList = activeTab === 'pending' ? MOCK_PENDING_USERS : MOCK_ACTIVE_USERS;

  const handleApprove = (company: string) => {
    Alert.alert("Onaylandı", `${company} başarıyla onaylandı ve aktif bayiler arasına eklendi.`);
  };

  const handleReject = (company: string) => {
    Alert.alert("Reddedildi", `${company} başvurusu reddedildi.`);
  };

  const handleDetails = (id: string) => {
    router.push(`/user-details?id=${id}`);
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="bg-[#f8f9fb] flex-1">
      {/* Header */}
      <View className="bg-white border-b border-gray-200">
        <View className="flex-row items-center p-4 pb-2">
          <View>
            <Text className="text-[#0a1628] font-bold text-xl">Galerici Yönetimi</Text>
            <Text className="text-gray-500 text-xs mt-0.5">Yeni kayıt olan ve onay bekleyenleri yönetin</Text>
          </View>
        </View>

        {/* Search Bar */}
        <View className="px-4 py-2 mb-2">
          <View className="flex-row items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
            <Search size={18} color="#9ca3af" />
            <TextInput 
              placeholder="Galeri veya Vergi No ile ara..."
              placeholderTextColor="#9ca3af"
              className="flex-1 ml-2 text-sm text-gray-800"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Custom Tabs */}
        <View className="flex-row px-4 pt-2">
          <TouchableOpacity 
            className={`flex-1 pb-3 items-center border-b-2 ${activeTab === 'pending' ? 'border-[#0a1628]' : 'border-transparent'}`}
            onPress={() => setActiveTab('pending')}
          >
            <Text className={`font-bold ${activeTab === 'pending' ? 'text-[#0a1628]' : 'text-gray-400'}`}>Onay Kuyruğu</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            className={`flex-1 pb-3 items-center border-b-2 ${activeTab === 'active' ? 'border-[#003366]' : 'border-transparent'}`}
            onPress={() => setActiveTab('active')}
          >
            <Text className={`font-bold ${activeTab === 'active' ? 'text-[#003366]' : 'text-gray-400'}`}>Aktif Bayiler</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        
        {/* Horizontal Stats Cards */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          className="mt-4 mb-2"
          contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
        >
          <View className="bg-white border border-gray-200 rounded-xl p-3 w-36 shadow-sm">
            <Text className="text-xs font-medium text-gray-500">Bekleyen Başvuru</Text>
            <View className="flex-row justify-between items-end mt-1">
              <Text className="text-xl font-bold text-[#0a1628]">24</Text>
              <Text className="text-[10px] font-bold text-red-500">+5 ↗</Text>
            </View>
          </View>
          <View className="bg-white border border-gray-200 rounded-xl p-3 w-36 shadow-sm">
            <Text className="text-xs font-medium text-gray-500">Bugün Onaylanan</Text>
            <View className="flex-row justify-between items-end mt-1">
              <Text className="text-xl font-bold text-[#0a1628]">12</Text>
              <Text className="text-[10px] font-bold text-green-600">Verimli</Text>
            </View>
          </View>
          <View className="bg-white border border-gray-200 rounded-xl p-3 w-36 shadow-sm">
            <Text className="text-xs font-medium text-gray-500">Toplam Bayi</Text>
            <View className="flex-row justify-between items-end mt-1">
              <Text className="text-xl font-bold text-[#0a1628]">1,482</Text>
              <Text className="text-[10px] font-bold text-blue-600">Büyüme</Text>
            </View>
          </View>
        </ScrollView>

        {/* User Cards List */}
        <View className="p-4">
          {currentList.map((user) => (
            <View key={user.id} className="bg-white rounded-2xl p-4 mb-4 border border-gray-100 shadow-sm">
              
              {/* Top Row: Company & Badge */}
              <View className="flex-row justify-between items-start mb-3">
                <View className="flex-1 pr-2">
                  <Text className="text-base font-bold text-[#0a1628] leading-tight">{user.companyName}</Text>
                  <Text className="text-xs text-gray-400 mt-0.5">{user.location}</Text>
                </View>
                <View className={`px-2 py-1 rounded-md ${activeTab === 'pending' ? 'bg-blue-50' : 'bg-green-50'}`}>
                  <Text className={`text-[10px] font-bold ${activeTab === 'pending' ? 'text-blue-600' : 'text-green-600'}`}>{user.status}</Text>
                </View>
              </View>

              {/* Info Row: Contact & Tax */}
              <View className="bg-gray-50 rounded-xl p-3 mb-4">
                <View className="flex-row justify-between items-center mb-1.5">
                  <Text className="text-[11px] text-gray-500 font-medium">Vergi No:</Text>
                  <Text className="text-xs font-bold text-gray-700">{user.taxNo}</Text>
                </View>
                <View className="flex-row justify-between items-center mb-1.5">
                  <Text className="text-[11px] text-gray-500 font-medium">E-Posta:</Text>
                  <Text className="text-xs font-medium text-gray-800">{user.email}</Text>
                </View>
                <View className="flex-row justify-between items-center">
                  <Text className="text-[11px] text-gray-500 font-medium">Telefon:</Text>
                  <Text className="text-xs font-medium text-gray-800">{user.phone}</Text>
                </View>
              </View>

              {/* Action Buttons */}
              <View className="flex-row justify-end gap-3 pt-1 border-t border-gray-100">
                <TouchableOpacity 
                  className="p-2 bg-gray-50 border border-gray-200 rounded-full"
                  onPress={() => handleDetails(user.id)}
                >
                  <Edit3 size={20} color="#6b7280" />
                </TouchableOpacity>

                {activeTab === 'pending' && (
                  <>
                    <TouchableOpacity 
                      className="p-2 bg-red-50 border border-red-100 rounded-full"
                      onPress={() => handleReject(user.companyName)}
                    >
                      <XCircle size={20} color="#ef4444" />
                    </TouchableOpacity>

                    <TouchableOpacity 
                      className="p-2 bg-[#003366] rounded-full flex-row items-center justify-center pl-3 pr-4"
                      onPress={() => handleApprove(user.companyName)}
                    >
                      <CheckCircle2 size={18} color="#ffffff" />
                      <Text className="text-white font-semibold text-sm ml-1.5">Onayla</Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            </View>
          ))}
        </View>

        <View className="h-10" />
      </ScrollView>
      <BottomTabBar />
    </SafeAreaView>
  );
}
