import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal, Pressable } from 'react-native';
import { Wrench, UploadCloud, X } from 'lucide-react-native';
import { RHFFormInput, RHFDateInput, SectionTitle, ImagePickerBox } from './UIComponents';
import CarSkeleton, { CarParts, DamageType, DAMAGE_COLORS, DAMAGE_LABELS, CAR_PARTS_LABELS } from './CarSkeleton';
import { useFormContext } from 'react-hook-form';
import { DamageInfo } from '../../types';

export default function DamageDetailsTab() {
  const { watch, setValue } = useFormContext();
  const damage = watch('damage') || {};
  const damages = damage.damagesMap || {};

  const [selectedPart, setSelectedPart] = useState<CarParts | null>(null);

  const handlePartPress = (part: CarParts) => {
    setSelectedPart(part);
  };

  const handleSelectDamage = (status: DamageType | null) => {
    if (selectedPart) {
      if (status === null) {
        const newDamages = { ...damages };
        delete newDamages[selectedPart];
        setValue('damage.damagesMap', newDamages, { shouldValidate: true });
      } else {
        setValue('damage.damagesMap', { ...damages, [selectedPart]: status }, { shouldValidate: true });
      }
      setSelectedPart(null);
    }
  };

  // List of all parts for the UI
  const partsList: CarParts[] = [
    'kaput', 'onTampon', 'sagOnCamurluk', 'solOnCamurluk', 
    'tavan', 'sagOnKapi', 'solOnKapi', 'sagArkaKapi', 
    'solArkaKapi', 'bagaj', 'sagArkaCamurluk', 'solArkaCamurluk', 'arkaTampon'
  ];

  return (
    <View className="bg-white rounded-2xl p-5 mb-6 border border-gray-100 shadow-sm">
      <SectionTitle title="2. Hasar Detay ve Ekspertiz" icon={Wrench} />

      <View className="mt-2">
        <Text className="text-sm font-bold text-gray-700 mb-1 text-center">İnteraktif Ekspertiz Şeması</Text>
        <Text className="text-xs text-gray-500 mb-4 text-center">Durumunu değiştirmek istediğiniz parçaya tıklayın.</Text>
        
        {/* Interactive SVG Car Map */}
        <CarSkeleton damages={damages as unknown as Record<CarParts, DamageType>} onPartPress={handlePartPress} />
        
        {/* Legend */}
        <View className="flex-row flex-wrap justify-center gap-2 mt-4 mb-6 px-2">
          {Object.entries(DAMAGE_LABELS).map(([key, label]) => (
            <View key={key} className="flex-row items-center gap-1.5">
              <View 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: DAMAGE_COLORS[key as Exclude<DamageType, null>] }} 
              />
              <Text className="text-xs text-gray-600 font-medium">{label}</Text>
            </View>
          ))}
        </View>

        {/* List of parts to select manually if they prefer */}
        <Text className="text-sm font-bold text-gray-700 mb-3 mt-4">Kaporta Durum Listesi</Text>
        <View className="bg-gray-50 rounded-xl p-3 border border-gray-200">
          {partsList.map((part) => (
            <TouchableOpacity 
              key={part}
              onPress={() => handlePartPress(part)}
              className="flex-row items-center justify-between py-3 border-b border-gray-200 last:border-b-0"
            >
              <Text className="text-[14px] text-gray-700">{CAR_PARTS_LABELS[part]}</Text>
              <View className="flex-row items-center gap-2">
                {damages[part] ? (
                  <View 
                    className="px-2.5 py-1 rounded-md" 
                    style={{ backgroundColor: DAMAGE_COLORS[damages[part] as Exclude<DamageType, null>] + '20' }} // 20% opacity background
                  >
                    <Text className="text-xs font-bold" style={{ color: DAMAGE_COLORS[damages[part] as Exclude<DamageType, null>] }}>
                      {DAMAGE_LABELS[damages[part] as Exclude<DamageType, null>]}
                    </Text>
                  </View>
                ) : (
                  <Text className="text-xs text-gray-400">Belirtilmedi</Text>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Modal for selecting damage status */}
      <Modal
        visible={!!selectedPart}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setSelectedPart(null)}
      >
        <Pressable 
          className="flex-1 bg-black/50 justify-center items-center px-6"
          onPress={() => setSelectedPart(null)}
        >
          <Pressable className="bg-white w-full rounded-2xl p-5 shadow-lg">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-lg font-bold text-gray-900">
                {selectedPart ? CAR_PARTS_LABELS[selectedPart] : ''}
              </Text>
              <TouchableOpacity onPress={() => setSelectedPart(null)} className="p-1">
                <X size={20} color="#6b7280" />
              </TouchableOpacity>
            </View>
            
            <Text className="text-sm text-gray-500 mb-4">Lütfen seçilen parçanın güncel durumunu işaretleyin.</Text>

            <View className="gap-3">
              {(Object.keys(DAMAGE_LABELS) as DamageType[]).map((status) => (
                <TouchableOpacity
                  key={status!}
                  onPress={() => handleSelectDamage(status)}
                  className="flex-row items-center justify-between p-4 rounded-xl border border-gray-200"
                  style={{ 
                    backgroundColor: damages[selectedPart!] === status ? DAMAGE_COLORS[status!] + '10' : '#ffffff',
                    borderColor: damages[selectedPart!] === status ? DAMAGE_COLORS[status!] : '#e5e7eb'
                  }}
                >
                  <View className="flex-row items-center gap-3">
                    <View 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: DAMAGE_COLORS[status!] }} 
                    />
                    <Text 
                      className="text-[15px] font-medium"
                      style={{ color: damages[selectedPart!] === status ? DAMAGE_COLORS[status!] : '#4b5563' }}
                    >
                      {DAMAGE_LABELS[status!]}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
              
              {/* Option to clear selection */}
              <TouchableOpacity
                onPress={() => handleSelectDamage(null)}
                className="mt-2 py-3"
              >
                <Text className="text-center text-sm text-gray-500 font-medium">Seçimi Temizle</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Muayene ve Tramer (Existing) */}
      <View className="mt-8 pt-6 border-t border-gray-100">
        <Text className="text-sm font-bold text-gray-700 mb-3">Muayene ve Tramer</Text>
        <RHFDateInput name="damage.muayeneBitis" label="Muayene Bitiş Tarihi" placeholder="GG/AA/YYYY" />
        
        <Text className="text-sm font-bold text-gray-700 mt-4 mb-3">Tramer Hasar Kaydı</Text>
        
        <View className="flex-row gap-3 mb-4">
          <TouchableOpacity 
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl p-3 flex-row items-center justify-between"
            onPress={() => setValue('damage.agirHasarKaydi', !damage.agirHasarKaydi, { shouldValidate: true })}
            activeOpacity={0.8}
          >
            <Text className="text-[13px] font-bold text-gray-900">Ağır Hasar</Text>
            <View className={`w-10 h-6 rounded-full p-0.5 justify-center ${damage.agirHasarKaydi ? 'bg-red-500' : 'bg-gray-300'}`}>
              <View className={`w-5 h-5 rounded-full bg-white shadow-sm ${damage.agirHasarKaydi ? 'self-end' : 'self-start'}`} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl p-3 flex-row items-center justify-between"
            onPress={() => setValue('damage.pertKaydi', !damage.pertKaydi, { shouldValidate: true })}
            activeOpacity={0.8}
          >
            <Text className="text-[13px] font-bold text-gray-900">Pert Kaydı</Text>
            <View className={`w-10 h-6 rounded-full p-0.5 justify-center ${damage.pertKaydi ? 'bg-red-500' : 'bg-gray-300'}`}>
              <View className={`w-5 h-5 rounded-full bg-white shadow-sm ${damage.pertKaydi ? 'self-end' : 'self-start'}`} />
            </View>
          </TouchableOpacity>
        </View>

        <RHFFormInput name="damage.hasarTuru" label="ERP-Çarpışma / Hasar Türü" placeholder="Örn: ERP-Çarpışma" />
        <RHFFormInput name="damage.tamirTutari" label="Tamir Tutarı" placeholder="0.00" isCurrency />
      </View>

      {/* Görseller */}
      <View className="mt-6 pt-6 border-t border-gray-100">
        <Text className="text-sm font-bold text-gray-700 mb-3">Ekspertiz Sonuç Görselleri</Text>
        <ImagePickerBox 
          title="Belge veya Ekspertiz Raporu Yükle"
          subtitle="PNG veya JPG formatında görseller (Maks. 10 Görsel)"
          images={damage.images || []}
          onAddImages={(uris) => setValue('damage.images', [...(damage.images || []), ...uris], { shouldValidate: true })}
          onRemoveImage={(idx) => setValue('damage.images', damage.images?.filter((_: string, i: number) => i !== idx), { shouldValidate: true })}
          maxImages={10}
        />
      </View>
    </View>
  );
}
