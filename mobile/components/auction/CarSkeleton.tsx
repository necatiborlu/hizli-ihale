import React from 'react';
import { View, Image, TouchableOpacity, Dimensions, Text, DimensionValue } from 'react-native';
import { Plus } from 'lucide-react-native';

export type DamageType = 'orijinal' | 'degisen' | 'boyali' | 'lokal_boyali' | null;

export const DAMAGE_COLORS = {
  orijinal: '#22c55e',     // Yeşil
  degisen: '#ef4444',      // Kırmızı
  boyali: '#3b82f6',       // Mavi
  lokal_boyali: '#eab308', // Sarı
  default: '#ffffff',      // Beyaz
};

export const DAMAGE_LABELS = {
  orijinal: 'Orijinal',
  degisen: 'Değişen',
  boyali: 'Boyalı',
  lokal_boyali: 'Lokal', // Sığması için kısa isim
};

export type CarParts = 
  | 'onTampon' | 'sagOnCamurluk' | 'solOnCamurluk' | 'kaput' | 'tavan' 
  | 'sagOnKapi' | 'solOnKapi' | 'sagArkaKapi' | 'solArkaKapi' | 'bagaj' 
  | 'sagArkaCamurluk' | 'solArkaCamurluk' | 'arkaTampon';

export const CAR_PARTS_LABELS: Record<CarParts, string> = {
  onTampon: 'Ön Tampon',
  sagOnCamurluk: 'Sağ Ön Çamurluk',
  solOnCamurluk: 'Sol Ön Çamurluk',
  kaput: 'Kaput',
  tavan: 'Tavan',
  sagOnKapi: 'Sağ Ön Kapı',
  solOnKapi: 'Sol Ön Kapı',
  sagArkaKapi: 'Sağ Arka Kapı',
  solArkaKapi: 'Sol Arka Kapı',
  bagaj: 'Bagaj',
  sagArkaCamurluk: 'Sağ Arka Çamurluk',
  solArkaCamurluk: 'Sol Arka Çamurluk',
  arkaTampon: 'Arka Tampon',
};

interface CarSkeletonProps {
  damages: Record<CarParts, DamageType>;
  onPartPress: (part: CarParts) => void;
}

export default function CarSkeleton({ damages, onPartPress }: CarSkeletonProps) {
  const screenWidth = Dimensions.get('window').width;
  const containerWidth = Math.min(screenWidth - 60, 280); 
  const containerHeight = containerWidth * (1024 / 839); 

  // Her parçanın resim üzerindeki merkez yüzdelik koordinatları (x, y)
  const pinPositions: Record<CarParts, { left: string, top: string }> = {
    onTampon: { left: '50%', top: '10%' },
    kaput: { left: '50%', top: '24%' },
    tavan: { left: '50%', top: '51%' },
    bagaj: { left: '50%', top: '75%' },
    arkaTampon: { left: '50%', top: '89%' },

    solOnCamurluk: { left: '24%', top: '24%' },
    sagOnCamurluk: { left: '76%', top: '24%' },
    
    solOnKapi: { left: '21%', top: '42%' },
    sagOnKapi: { left: '79%', top: '42%' },
    
    solArkaKapi: { left: '21%', top: '60%' },
    sagArkaKapi: { left: '79%', top: '60%' },
    
    solArkaCamurluk: { left: '24%', top: '75%' },
    sagArkaCamurluk: { left: '76%', top: '75%' },
  };

  return (
    <View 
      className="items-center justify-center my-4" 
      style={{ width: containerWidth, height: containerHeight, alignSelf: 'center', position: 'relative' }}
    >
      {/* ARKA PLAN RESMİ */}
      <Image 
        source={require('../../assets/images/car-skeleton.png')}
        style={{ width: containerWidth, height: containerHeight, position: 'absolute', top: 0, left: 0 }}
        resizeMode="contain"
      />

      {/* İNTERAKTİF YAZI ETİKETLERİ (TEXT BADGES) */}
      {(Object.keys(pinPositions) as CarParts[]).map((part) => {
        const status = damages[part];
        const isSelected = status !== null;
        const color = status ? DAMAGE_COLORS[status] : DAMAGE_COLORS.default;
        
        // Etiketin tam ortalanması için özel kaydırma (transform)
        return (
          <TouchableOpacity
            key={part}
            activeOpacity={0.7}
            onPress={() => onPartPress(part)}
            style={{
              position: 'absolute',
              left: pinPositions[part].left as DimensionValue,
              top: pinPositions[part].top as DimensionValue,
              // Etiketin genişliği dinamik olacağı için translateX -50% ile kendi merkezini merkeze alır
              transform: [{ translateX: '-50%' }, { translateY: '-50%' }],
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
            }}
          >
            {isSelected ? (
              // SEÇİLİ DURUM: Renkli metin etiketi
              <View 
                style={{ 
                  backgroundColor: color + '20', // %12 saydamlıkta arkaplan
                  borderColor: color,
                  borderWidth: 1.5,
                  paddingHorizontal: 6,
                  paddingVertical: 3,
                  borderRadius: 6,
                  shadowColor: color,
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.2,
                  shadowRadius: 1,
                  elevation: 2,
                }}
              >
                <Text style={{ color: color, fontSize: 10, fontWeight: '800', textAlign: 'center' }}>
                  {DAMAGE_LABELS[status]}
                </Text>
              </View>
            ) : (
              // SEÇİLİ DEĞİLSE: Ufak bir artı butonu
              <View 
                style={{ 
                  width: 20, height: 20, borderRadius: 10, 
                  backgroundColor: 'rgba(255,255,255,0.7)', 
                  borderWidth: 1, borderColor: '#d1d5db',
                  alignItems: 'center', justifyContent: 'center' 
                }}
              >
                <Plus size={12} color="#9ca3af" strokeWidth={3} />
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
