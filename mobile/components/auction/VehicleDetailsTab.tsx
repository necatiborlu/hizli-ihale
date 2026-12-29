import React, { useState } from 'react';
import { View } from 'react-native';
import { Car } from 'lucide-react-native';
import { RHFFormInput, RHFFormSelect, SectionTitle, SubTitle, SelectionModal, ImagePickerBox } from './UIComponents';
import { useFormContext } from 'react-hook-form';

export default function VehicleDetailsTab() {
  const { watch, setValue } = useFormContext();
  const images = watch('vehicle.images') || [];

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
      <SectionTitle title="1. Araç Detayı" icon={Car} />

      <SubTitle title="ARAÇ ÖZELLİĞİ" />
      
      <View className="flex-row gap-4">
        <View className="flex-1">
          <RHFFormInput name="vehicle.marka" label="Marka Adı" placeholder="Örn: Volkswagen" required />
        </View>
        <View className="flex-1">
          <RHFFormInput name="vehicle.model" label="Model Adı" placeholder="Örn: Passat" required />
        </View>
      </View>

      <View className="flex-row gap-4">
        <View className="flex-1">
          <RHFFormInput name="vehicle.donanim" label="Donanım Seviyesi" placeholder="Örn: 1.5 TSI Business DSG" />
        </View>
        <View className="flex-1">
          <RHFFormInput name="vehicle.yil" label="Üretim Yılı" placeholder="Örn: 2021" required keyboardType="numeric" />
        </View>
      </View>

      <View className="flex-row gap-4">
        <View className="flex-1">
          <RHFFormSelect name="vehicle.kasa" label="Kasa Tipi" placeholder="Sedan" onPress={() => openSelect('vehicle.kasa', 'Kasa Tipi', ['Sedan', 'Hatchback', 'SUV', 'Station Wagon', 'Coupe', 'Minivan'])} />
        </View>
        <View className="flex-1">
          <RHFFormSelect name="vehicle.sanziman" label="Şanzıman" placeholder="Otomatik" onPress={() => openSelect('vehicle.sanziman', 'Şanzıman', ['Otomatik', 'Yarı Otomatik', 'Manuel'])} />
        </View>
      </View>

      <View className="flex-row gap-4">
        <View className="flex-1">
          <RHFFormInput name="vehicle.renk" label="Renk" placeholder="Örn: Beyaz" />
        </View>
        <View className="flex-1">
          <RHFFormSelect name="vehicle.yakit" label="Yakıt Türü" placeholder="Benzin" onPress={() => openSelect('vehicle.yakit', 'Yakıt Türü', ['Benzin', 'Dizel', 'Hibrit', 'Elektrik', 'LPG'])} />
        </View>
      </View>

      <View className="h-4" />
      <SubTitle title="ARAÇ TANIMLARI" />
      <View className="flex-row gap-4">
        <View className="flex-1">
          <RHFFormInput name="vehicle.sase" label="Şase Numarası" placeholder="17 Haneli Şase No" required />
        </View>
        <View className="flex-1">
          <RHFFormInput name="vehicle.plaka" label="Plaka" placeholder="34 ABC 123" required />
        </View>
      </View>

      <View className="h-4" />
      <SubTitle title="MEKANİK RAPOR" />
      <View className="flex-row gap-4">
        <View className="flex-1">
          <RHFFormInput name="vehicle.egzoz" label="Egzoz" placeholder="Örn: Paslı" />
        </View>
        <View className="flex-1">
          <RHFFormInput name="vehicle.suspansiyon" label="Süspansiyon" placeholder="Örn: Ön düzen sesli" />
        </View>
      </View>
      <RHFFormInput name="vehicle.motor" label="Motor" placeholder="Örn: Yağ sızıntısı, turbo sesli" />

      <View className="h-4" />
      <SubTitle title="DİĞER BİLGİLER" />
      <View className="flex-row gap-4">
        <View className="flex-1">
          <RHFFormInput name="vehicle.anahtar" label="Anahtar Sayısı" placeholder="Örn: 2" keyboardType="numeric" />
        </View>
        <View className="flex-1">
          <RHFFormInput name="vehicle.obd" label="Araç Arıza Tespit (OBD)" placeholder="Hata kodları..." />
        </View>
      </View>
      <RHFFormInput name="vehicle.kilit" label="Kilit Sistemi" placeholder="Örn: Orijinal anahtar hasarlı" />

      <View className="h-4" />
      <SubTitle title="ARAÇ GÖRSELLERİ" />
      <ImagePickerBox 
        title="Araç Fotoğraflarını Yükle"
        subtitle="Dış, iç ve detay fotoğraflarını seçmek için tıklayın"
        images={images}
        onAddImages={(uris) => {
          const newImages = [...images, ...uris];
          setValue('vehicle.images', newImages, { shouldValidate: true });
        }}
        onRemoveImage={(idx) => {
          const newImages = images.filter((_: string, i: number) => i !== idx);
          setValue('vehicle.images', newImages, { shouldValidate: true });
        }}
      />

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
