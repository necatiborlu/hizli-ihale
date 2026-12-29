import { create } from 'zustand';

interface RegisterState {
  // Step 1: Temel Hesap
  ad: string;
  soyad: string;
  bayiIsmi: string;
  telefon: string;
  eposta: string;
  sifre: string;
  sifreTekrar: string;
  sozlesmeKabul: boolean;
  kayitTipi: 'telefon' | 'eposta';

  // Step 2: Kurumsal Profil
  firmaAdi: string;
  vergiNumarasi: string;
  vergiDairesi: string;
  yetkiBelgeNo: string;
  yetkiBelgeAdi: string;

  // Step 3: Firma Temsilci
  temsilciAdSoyad: string;
  temsilciEposta: string;
  temsilciTelefon: string;

  // Step 4: Belgeler & Adres
  il: string;
  ilce: string;
  detayliAdres: string;
  yetkiBelgesiUri: string | null;
  vergiLevhasiUri: string | null;

  setField: <K extends keyof RegisterState>(field: K, value: RegisterState[K]) => void;
  resetForm: () => void;
}

const initialState = {
  ad: '',
  soyad: '',
  bayiIsmi: '',
  telefon: '',
  eposta: '',
  sifre: '',
  sifreTekrar: '',
  sozlesmeKabul: false,
  kayitTipi: 'telefon' as const,

  firmaAdi: '',
  vergiNumarasi: '',
  vergiDairesi: '',
  yetkiBelgeNo: '',
  yetkiBelgeAdi: '',

  temsilciAdSoyad: '',
  temsilciEposta: '',
  temsilciTelefon: '',

  il: '',
  ilce: '',
  detayliAdres: '',
  yetkiBelgesiUri: null,
  vergiLevhasiUri: null,
};

export const useRegisterStore = create<RegisterState>((set) => ({
  ...initialState,
  setField: (field, value) => set({ [field]: value }),
  resetForm: () => set(initialState),
}));
