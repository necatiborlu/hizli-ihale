import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, ChevronDown, Info } from 'lucide-react-native';
import SelectModal from './SelectModal';
import { FilterInfo } from '../../types';

interface CreateFilterModalProps {
  visible: boolean;
  onClose: () => void;
  initialData?: FilterInfo | null;
}

const BRANDS = [
  { id: 'audi', label: 'Audi' },
  { id: 'bmw', label: 'BMW' },
  { id: 'fiat', label: 'Fiat' },
  { id: 'ford', label: 'Ford' },
  { id: 'honda', label: 'Honda' },
  { id: 'mercedes', label: 'Mercedes-Benz' },
  { id: 'renault', label: 'Renault' },
  { id: 'skoda', label: 'Skoda' },
  { id: 'toyota', label: 'Toyota' },
  { id: 'vw', label: 'Volkswagen' },
];

const MODELS: Record<string, {id: string, label: string}[]> = {
  skoda: [
    { id: 'superb', label: 'Superb' },
    { id: 'octavia', label: 'Octavia' },
    { id: 'scala', label: 'Scala' },
    { id: 'kodiaq', label: 'Kodiaq' },
  ],
  vw: [
    { id: 'passat', label: 'Passat' },
    { id: 'golf', label: 'Golf' },
    { id: 'polo', label: 'Polo' },
    { id: 'tiguan', label: 'Tiguan' },
  ],
  default: [
    { id: 'model1', label: 'Model 1' },
    { id: 'model2', label: 'Model 2' },
    { id: 'model3', label: 'Model 3' },
  ]
};

const CONDITIONS = [
  { id: 'hepsi', label: 'Hepsi' },
  { id: 'sifir', label: 'Sıfıra yakın' },
  { id: 'iyi', label: 'İyi' },
  { id: 'orta', label: 'Orta' },
  { id: 'kotu', label: 'Kötü' },
  { id: 'agir', label: 'Ağır Hasarlı' },
];

const TRANSMISSIONS = [
  { id: 'otomatik', label: 'Otomatik' },
  { id: 'yari', label: 'Yarı Otomatik' },
  { id: 'manuel', label: 'Manuel' },
];

const PRICES = [
  { id: '0-500', label: '0 - 500.000 TL' },
  { id: '500-1000', label: '500.000 - 1.000.000 TL' },
  { id: '1000-2000', label: '1.000.000 - 2.000.000 TL' },
  { id: '2000+', label: '2.000.000 TL ve üzeri' },
];

export default function CreateFilterModal({ visible, onClose, initialData }: CreateFilterModalProps) {
  // Form States
  const [brand, setBrand] = useState<string | null>(null);
  const [model, setModel] = useState<string | null>(null);
  const [minKm, setMinKm] = useState('');
  const [maxKm, setMaxKm] = useState('');
  const [price, setPrice] = useState<string | null>(null);
  const [condition, setCondition] = useState<string | null>(null);
  const [transmission, setTransmission] = useState<string | null>(null);

  // Modal States
  const [activeModal, setActiveModal] = useState<'brand' | 'model' | 'price' | 'condition' | 'transmission' | null>(null);

  React.useEffect(() => {
    if (visible) {
      if (initialData) {
        setBrand(initialData.brand || null);
        setModel(initialData.model || null);
        setMinKm(initialData.minKm ? formatNumber(initialData.minKm.toString()) : '');
        setMaxKm(initialData.maxKm ? formatNumber(initialData.maxKm.toString()) : '');
        setPrice(initialData.price || null);
        setCondition(initialData.condition || null);
        setTransmission(initialData.transmission || null);
      } else {
        setBrand(null);
        setModel(null);
        setMinKm('');
        setMaxKm('');
        setPrice(null);
        setCondition(null);
        setTransmission(null);
      }
    }
  }, [visible, initialData]);

  const formatNumber = (val: string) => {
    const num = val.replace(/\D/g, '');
    if (!num) return '';
    return num.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  const handleMinKmChange = (text: string) => {
    setMinKm(formatNumber(text));
  };

  const handleMaxKmChange = (text: string) => {
    setMaxKm(formatNumber(text));
  };

  const getLabel = (options: {id: string, label: string}[], id: string | null) => {
    if (!id) return null;
    return options.find(o => o.id === id)?.label || null;
  };

  const availableModels = brand && MODELS[brand] ? MODELS[brand] : MODELS.default;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 bg-white">
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-4 border-b border-gray-100">
          <View className="flex-row items-center">
            <Text className="text-xl font-extrabold text-[#1c64f2] tracking-tighter">Hızlı</Text>
            <Text className="text-xl font-extrabold text-[#0a1628] tracking-tight">ihale</Text>
          </View>
          <TouchableOpacity onPress={onClose} className="p-2 -mr-2">
            <X size={24} color="#0a1628" />
          </TouchableOpacity>
        </View>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <View className="px-5 py-6 gap-5">
            
            {/* Marka Select */}
            <TouchableOpacity 
              className="flex-row items-center justify-between border border-gray-300 rounded-xl px-4 py-4"
              onPress={() => setActiveModal('brand')}
            >
              <Text className={`text-base ${brand ? 'text-[#0a1628]' : 'text-gray-500'}`}>
                {getLabel(BRANDS, brand) || 'Marka'}
              </Text>
              <ChevronDown size={20} color="#6b7280" />
            </TouchableOpacity>

            {/* Model Select */}
            <TouchableOpacity 
              className="flex-row items-center justify-between border border-gray-300 rounded-xl px-4 py-4"
              onPress={() => {
                if (brand) setActiveModal('model');
              }}
              disabled={!brand}
            >
              <Text className={`text-base ${model ? 'text-[#0a1628]' : 'text-gray-500'} ${!brand && 'opacity-50'}`}>
                {getLabel(availableModels, model) || 'Model'}
              </Text>
              <ChevronDown size={20} color="#6b7280" />
            </TouchableOpacity>

            <Text className="text-lg font-bold text-[#0a1628] mt-4">Diğer seçenekler (Opsiyonel)</Text>

            {/* KM Group */}
            <View className="border border-gray-300 rounded-xl p-4">
              <Text className="text-base font-bold text-[#0a1628] mb-4">KM</Text>
              <View className="gap-3">
                {/* Min KM */}
                <View className="flex-row items-center border border-gray-300 rounded-xl px-4">
                  <TextInput
                    className="flex-1 py-4 text-base text-[#0a1628]"
                    placeholder="Min KM"
                    placeholderTextColor="#9ca3af"
                    keyboardType="numeric"
                    value={minKm}
                    onChangeText={handleMinKmChange}
                  />
                  <Text className="text-gray-500 text-sm ml-2">KM</Text>
                </View>
                {/* Max KM */}
                <View className="flex-row items-center border border-gray-300 rounded-xl px-4">
                  <TextInput
                    className="flex-1 py-4 text-base text-[#0a1628]"
                    placeholder="Max KM"
                    placeholderTextColor="#9ca3af"
                    keyboardType="numeric"
                    value={maxKm}
                    onChangeText={handleMaxKmChange}
                  />
                  <Text className="text-gray-500 text-sm ml-2">KM</Text>
                </View>
              </View>
            </View>

            {/* Fiyat Select */}
            <TouchableOpacity 
              className="flex-row items-center justify-between border border-gray-300 rounded-xl px-4 py-4"
              onPress={() => setActiveModal('price')}
            >
              <Text className={`text-base ${price ? 'text-[#0a1628]' : 'text-gray-500'}`}>
                {getLabel(PRICES, price) || 'Fiyat'}
              </Text>
              <ChevronDown size={20} color="#6b7280" />
            </TouchableOpacity>

            {/* Kondisyon Select */}
            <TouchableOpacity 
              className="flex-row items-center justify-between border border-gray-300 rounded-xl px-4 py-4"
              onPress={() => setActiveModal('condition')}
            >
              <Text className={`text-base ${condition ? 'text-[#0a1628]' : 'text-gray-500'}`}>
                {getLabel(CONDITIONS, condition) || 'Kondisyon Durumu'}
              </Text>
              <ChevronDown size={20} color="#6b7280" />
            </TouchableOpacity>

            {/* Şanzıman Select */}
            <TouchableOpacity 
              className="flex-row items-center justify-between border border-gray-300 rounded-xl px-4 py-4"
              onPress={() => setActiveModal('transmission')}
            >
              <Text className={`text-base ${transmission ? 'text-[#0a1628]' : 'text-gray-500'}`}>
                {getLabel(TRANSMISSIONS, transmission) || 'Şanzıman'}
              </Text>
              <ChevronDown size={20} color="#6b7280" />
            </TouchableOpacity>

            {/* Info Box */}
            <View className="bg-blue-50/50 p-4 rounded-xl flex-row items-start mt-2">
              <Info size={20} color="#6b7280" className="mr-3 mt-0.5" />
              <Text className="flex-1 text-sm text-gray-500 leading-5">
                Filtrenize uygun araç yayınlandığında, size bildirim göndereceğiz.
              </Text>
            </View>

          </View>
        </ScrollView>

        {/* Bottom Save Button */}
        <View className="p-4 border-t border-gray-100 bg-white">
          <TouchableOpacity 
            className="bg-[#1c64f2] py-4 rounded-xl items-center justify-center"
            onPress={onClose}
          >
            <Text className="text-white font-bold text-base">Filtreyi bu seçeneklerle kaydet</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Select Modals */}
      <SelectModal
        visible={activeModal === 'brand'}
        onClose={() => setActiveModal(null)}
        title="Marka Seçin"
        options={BRANDS}
        selectedValue={brand}
        onSelect={(val) => {
          setBrand(val);
          setModel(null); // Reset model when brand changes
        }}
        searchable={true}
      />

      <SelectModal
        visible={activeModal === 'model'}
        onClose={() => setActiveModal(null)}
        title="Model Seçin"
        options={availableModels}
        selectedValue={model}
        onSelect={setModel}
        searchable={true}
      />

      <SelectModal
        visible={activeModal === 'price'}
        onClose={() => setActiveModal(null)}
        title="Fiyat Seçin"
        options={PRICES}
        selectedValue={price}
        onSelect={setPrice}
      />

      <SelectModal
        visible={activeModal === 'condition'}
        onClose={() => setActiveModal(null)}
        title="Kondisyon Durumu"
        options={CONDITIONS}
        selectedValue={condition}
        onSelect={setCondition}
      />

      <SelectModal
        visible={activeModal === 'transmission'}
        onClose={() => setActiveModal(null)}
        title="Şanzıman"
        options={TRANSMISSIONS}
        selectedValue={transmission}
        onSelect={setTransmission}
      />

    </Modal>
  );
}
