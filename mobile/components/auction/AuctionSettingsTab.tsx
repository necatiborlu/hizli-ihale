import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { Settings } from 'lucide-react-native';
import { RHFFormInput, RHFFormSelect, RHFDateInput, ToggleRow, SectionTitle, SubTitle, SelectionModal } from './UIComponents';
import { useFormContext, Controller } from 'react-hook-form';
import { Auction } from '../../types';

export default function AuctionSettingsTab() {
  const { watch, setValue, control } = useFormContext();
  const auction = watch('auction') || {};
  const [extendBidding, setExtendBidding] = useState(true);
  

  const [modalConfig, setModalConfig] = useState({
    visible: false,
    key: '',
    title: '',
    options: [] as string[]
  });

  const openSelect = (key: string, title: string, options: string[]) => {
    setModalConfig({ visible: true, key, title, options });
  };

  return (
    <View className="bg-white rounded-2xl p-5 mb-6 border border-gray-100 shadow-sm">
      <SectionTitle title="3. İhale Ayarları" icon={Settings} />

      <SubTitle title="FİYATLANDIRMA" />
      <RHFFormInput name="auction.baslangicFiyati" label="Başlangıç Fiyatı" placeholder="1.250.000" required isCurrency />
      <RHFFormSelect name="auction.artisMiktari" label="Min. Artış Miktarı" placeholder="10.000" onPress={() => openSelect('auction.artisMiktari', 'Artış Miktarı', ['1.000 ₺', '2.500 ₺', '5.000 ₺', '10.000 ₺', '20.000 ₺'])} required />
      <RHFFormInput name="auction.hemenAlFiyati" label="Hemen Al Fiyatı (Opsiyonel)" placeholder="Belirlenmedi" isCurrency />

      <View className="h-4" />
      <SubTitle title="ZAMANLAMA" />
      
      <Text className="text-sm text-gray-700 mb-1.5 font-medium">İhale Başlangıç</Text>
      <View className="flex-row gap-3 mb-4">
        <View className="flex-[3]">
          <RHFDateInput name="auction.baslangicTarihi" label="" placeholder="11/15/2023" />
        </View>
        <View className="flex-[2]">
          <Controller
            control={control}
            name="auction.baslangicSaati"
            render={({ field: { onChange, value } }) => (
              <View className="border border-gray-300 rounded-lg bg-white px-3.5">
                <TextInput 
                  className="py-3.5 text-[15px] text-gray-900"
                  placeholder="10:00" 
                  placeholderTextColor="#9ca3af"
                  value={value}
                  onChangeText={onChange}
                />
              </View>
            )}
          />
        </View>
      </View>

      <Text className="text-sm text-gray-700 mb-1.5 font-medium">İhale Bitiş</Text>
      <View className="flex-row gap-3 mb-4">
        <View className="flex-[3]">
          <RHFDateInput name="auction.bitisTarihi" label="" placeholder="11/18/2023" />
        </View>
        <View className="flex-[2]">
          <Controller
            control={control}
            name="auction.bitisSaati"
            render={({ field: { onChange, value } }) => (
              <View className="border border-gray-300 rounded-lg bg-white px-3.5">
                <TextInput 
                  className="py-3.5 text-[15px] text-gray-900"
                  placeholder="15:00" 
                  placeholderTextColor="#9ca3af"
                  value={value}
                  onChangeText={onChange}
                />
              </View>
            )}
          />
        </View>
      </View>

      <View className="h-4" />
      <SubTitle title="KURALLAR" />
      
      <View className="bg-surface rounded-xl p-2">
        <ToggleRow 
          title="Son Dakika Uzatması" 
          description="Son 5 dakikada teklif gelirse uzat."
          value={extendBidding}
          onValueChange={setExtendBidding}
        />
      </View>

      <SelectionModal 
        visible={modalConfig.visible}
        title={modalConfig.title}
        options={modalConfig.options}
        onClose={() => setModalConfig(prev => ({ ...prev, visible: false }))}
        onSelect={(val) => {
          setValue(modalConfig.key, val, { shouldValidate: true });
        }}
      />
    </View>
  );
}
