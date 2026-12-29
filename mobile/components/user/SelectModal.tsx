import React, { useState, useMemo } from 'react';
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback, ScrollView, TextInput } from 'react-native';
import { X, Check, Search } from 'lucide-react-native';

interface Option {
  id: string;
  label: string;
}

interface SelectModalProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  options: Option[];
  selectedValue?: string | null;
  onSelect: (id: string) => void;
  searchable?: boolean;
}

export default function SelectModal({ 
  visible, 
  onClose, 
  title, 
  options, 
  selectedValue, 
  onSelect, 
  searchable = false 
}: SelectModalProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOptions = useMemo(() => {
    if (!searchQuery) return options;
    return options.filter(opt => 
      opt.label.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [options, searchQuery]);

  // Reset search when closed
  React.useEffect(() => {
    if (!visible) {
      setSearchQuery('');
    }
  }, [visible]);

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
        <TouchableWithoutFeedback>
          <View className="bg-white rounded-t-3xl pt-3 pb-10 px-6 max-h-[90%] min-h-[50%]">
            {/* Drag Handle */}
            <View className="w-12 h-1.5 bg-gray-200 rounded-full self-center mb-5" />

            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-xl font-bold text-[#0a1628]">{title}</Text>
              <TouchableOpacity onPress={onClose} className="p-2 bg-gray-100 rounded-full">
                <X size={20} color="#6b7280" />
              </TouchableOpacity>
            </View>

            {searchable && (
              <View className="flex-row items-center bg-gray-100 rounded-xl px-4 py-3 mb-4">
                <Search size={18} color="#9ca3af" />
                <TextInput 
                  className="flex-1 ml-2 text-base text-[#0a1628]"
                  placeholder="Arama yapın..."
                  placeholderTextColor="#9ca3af"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            )}

            <ScrollView 
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 20 }}
            >
              {filteredOptions.length === 0 ? (
                <View className="py-10 items-center">
                  <Text className="text-gray-400 text-base">Sonuç bulunamadı</Text>
                </View>
              ) : (
                <View className="gap-2">
                  {filteredOptions.map((option) => {
                    const isActive = selectedValue === option.id;
                    return (
                      <TouchableOpacity
                        key={option.id}
                        onPress={() => {
                          onSelect(option.id);
                          onClose();
                        }}
                        className={`flex-row items-center justify-between p-4 rounded-xl border ${isActive ? 'border-[#1c64f2] bg-blue-50' : 'border-gray-200 bg-white'}`}
                      >
                        <Text className={`text-base font-medium ${isActive ? 'text-[#1c64f2]' : 'text-gray-700'}`}>
                          {option.label}
                        </Text>
                        {isActive && <Check size={20} color="#1c64f2" />}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              )}
            </ScrollView>
          </View>
        </TouchableWithoutFeedback>
      </TouchableOpacity>
    </Modal>
  );
}
