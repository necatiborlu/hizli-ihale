import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, Trash2, Pencil } from 'lucide-react-native';
import CreateFilterModal from './CreateFilterModal';
import { FilterInfo } from '../../types';

interface NotificationModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function NotificationModal({ visible, onClose }: NotificationModalProps) {
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [editingFilter, setEditingFilter] = useState<FilterInfo | null>(null); // Store the filter being edited
  
  // Mock veri: Kayıtlı filtreler
  const [filters, setFilters] = useState([
    {
      id: '1',
      title: 'Skoda Superb',
      details: '150.000 km | Kondisyon: Sıfıra yakın | Şanzıman: Otomatik',
      formData: {
        brand: 'skoda',
        model: 'superb',
        minKm: '',
        maxKm: '150000',
        price: undefined,
        condition: 'sifir',
        transmission: 'otomatik'
      }
    }
  ]);

  const handleDelete = (id: string) => {
    setFilters(filters.filter(f => f.id !== id));
  };

  const handleClearAll = () => {
    setFilters([]);
  };

  const handleEdit = (filter: FilterInfo) => {
    setEditingFilter(filter.formData || null);
    setCreateModalVisible(true);
  };

  const handleCreateNew = () => {
    setEditingFilter(null);
    setCreateModalVisible(true);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 bg-[#f8f9fb]">
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-4 border-b border-gray-100 bg-white">
          <TouchableOpacity onPress={onClose} className="p-2 -ml-2">
            <X size={24} color="#0a1628" />
          </TouchableOpacity>
          
          <View className="flex-row items-center">
            <Text className="text-xl font-extrabold text-[#1c64f2] tracking-tighter">Hızlı</Text>
            <Text className="text-xl font-extrabold text-[#0a1628] tracking-tight">ihale</Text>
          </View>

          <TouchableOpacity 
            onPress={handleClearAll}
            className="bg-red-50 px-3 py-1.5 rounded-lg"
          >
            <Text className="text-red-500 font-bold text-sm">Temizle</Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView className="flex-1 px-4 mt-4" showsVerticalScrollIndicator={false}>
          {filters.length === 0 ? (
            <View className="flex-1 justify-center items-center mt-20">
              <Text className="text-gray-400 text-base font-medium">Henüz bildirim filtreniz yok.</Text>
            </View>
          ) : (
            <View className="gap-4">
              {filters.map((filter) => (
                <View key={filter.id} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                  <View className="flex-row justify-between items-start mb-2">
                    <Text className="text-base font-bold text-[#0a1628]">{filter.title}</Text>
                    <View className="flex-row items-center gap-4">
                      <TouchableOpacity 
                        onPress={() => handleEdit(filter)}
                        className="flex-row items-center"
                      >
                        <Pencil size={16} color="#1c64f2" />
                        <Text className="text-[#1c64f2] font-bold text-sm ml-1">Düzenle</Text>
                      </TouchableOpacity>
                      <TouchableOpacity 
                        onPress={() => handleDelete(filter.id)}
                        className="flex-row items-center"
                      >
                        <Trash2 size={16} color="#ef4444" />
                        <Text className="text-red-500 font-bold text-sm ml-1">Sil</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                  <Text className="text-gray-400 text-sm leading-5">
                    {filter.details}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </ScrollView>

        {/* Bottom Button */}
        <View className="p-4 bg-white border-t border-gray-100">
          <TouchableOpacity 
            className="bg-[#1c64f2] py-4 rounded-xl items-center justify-center"
            onPress={handleCreateNew}
          >
            <Text className="text-white font-bold text-base">Filtre oluştur</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <CreateFilterModal 
        visible={createModalVisible}
        onClose={() => setCreateModalVisible(false)}
        initialData={editingFilter}
      />
    </Modal>
  );
}
