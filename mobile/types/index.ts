export interface Vehicle {
  id?: string;
  brand?: string;
  model?: string;
  year?: number | string;
  plate?: string;
  mileage?: string;
  color?: string;
  gearType?: string;
  fuelType?: string;
  bodyType?: string;
  enginePower?: string;
  engineCapacity?: string;
  version?: string;
  hardware?: string;
  images?: string[];
  status?: string;
  expertColor?: string;
  expert?: string;
  marka?: string;
  donanim?: string;
  yil?: string;
  kasa?: string;
  sanziman?: string;
  renk?: string;
  yakit?: string;
  sase?: string;
  plaka?: string;
  egzoz?: string;
  suspansiyon?: string;
  motor?: string;
  anahtar?: string;
  obd?: string;
  kilit?: string;
  subModel?: string;
  image?: string;
  km?: string;
  kilometre?: string;
}

export interface Auction {
  id?: string;
  title?: string;
  startPrice?: string | number;
  minBidStep?: string | number;
  buyNowPrice?: string | number;
  startDate?: string;
  endDate?: string;
  status?: 'active' | 'completed' | 'draft' | 'none';
  highestBid?: string | number;
  myBid?: string | number;
  bidCount?: number;
  baslangicFiyati?: string;
  artisMiktari?: string;
  hemenAlFiyati?: string;
  baslangicTarihi?: string;
  baslangicSaati?: string;
  bitisTarihi?: string;
  bitisSaati?: string;
}

export interface DamageInfo {
  hasDamage?: boolean;
  damageDescription?: string;
  replacedParts?: string[];
  paintedParts?: string[];
  tramerAmount?: string;
  expertReportUri?: string;
  images?: string[];
  damagesMap?: Record<string, string | null>;
  muayeneBitis?: string;
  agirHasarKaydi?: boolean;
  pertKaydi?: boolean;
  hasarTuru?: string;
  tamirTutari?: string;
}

export interface Transaction {
  id: string;
  date: string;
  amount: string;
  type: 'incoming' | 'outgoing' | 'deposit' | 'withdrawal' | 'fee';
  status: 'completed' | 'pending' | 'failed';
  vehicle?: string;
  winner?: string;
  description?: string;
}

export interface ClosedAuction {
  id: string;
  vehicle: string;
  winner: string;
  price: string;
  status: string;
}

export interface FilterInfo {
  id?: string;
  title?: string;
  brand?: string;
  model?: string;
  maxPrice?: string;
  minYear?: string;
  minKm?: string;
  maxKm?: string;
  price?: string;
  condition?: string;
  transmission?: string;
  formData?: FilterInfo;
}

export interface AuctionData {
  id: string;
  image: string;
  title: string;
  location: string;
  bidCount: number;
  timeLeft: string;
  currentBid: string;
  status: 'active' | 'winning' | 'outbid' | 'won' | 'lost' | 'none' | 'highest' | 'surpassed';
  highestBid?: string | number;
}
