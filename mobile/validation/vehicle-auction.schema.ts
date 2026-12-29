import * as yup from 'yup';

export const vehicleInfoSchema = yup.object().shape({
  marka: yup.string().required('Marka zorunludur.'),
  model: yup.string().required('Model zorunludur.'),
  yil: yup.string().required('Yıl zorunludur.'),
  kasa: yup.string().nullable(),
  sanziman: yup.string().nullable(),
  renk: yup.string().nullable(),
  yakit: yup.string().nullable(),
  donanim: yup.string().nullable(),
  sase: yup.string().required('Şase numarası zorunludur.'),
  plaka: yup.string().required('Plaka zorunludur.'),
  egzoz: yup.string().nullable(),
  suspansiyon: yup.string().nullable(),
  motor: yup.string().nullable(),
  anahtar: yup.string().nullable(),
  obd: yup.string().nullable(),
  kilit: yup.string().nullable(),
  images: yup.array().of(yup.string()).nullable(),
});

export const damageInfoSchema = yup.object().shape({
  hasDamage: yup.boolean().nullable(),
  damageDescription: yup.string().nullable(),
  replacedParts: yup.array().of(yup.string()).nullable(),
  paintedParts: yup.array().of(yup.string()).nullable(),
  tramerAmount: yup.string().nullable(),
  expertReportUri: yup.string().nullable(),
  images: yup.array().of(yup.string()).nullable(),
  damagesMap: yup.lazy(val => typeof val === 'object' ? yup.object() : yup.mixed()),
  muayeneBitis: yup.string().nullable(),
  agirHasarKaydi: yup.boolean().nullable(),
  pertKaydi: yup.boolean().nullable(),
  hasarTuru: yup.string().nullable(),
  tamirTutari: yup.string().nullable(),
});

export const auctionInfoSchema = yup.object().shape({
  baslangicFiyati: yup.string().required('Başlangıç fiyatı zorunludur.'),
  artisMiktari: yup.string().required('Artış miktarı zorunludur.'),
  hemenAlFiyati: yup.string().nullable(),
  baslangicTarihi: yup.string().nullable(),
  baslangicSaati: yup.string().nullable(),
  bitisTarihi: yup.string().nullable(),
  bitisSaati: yup.string().nullable(),
});

export const addVehicleSchema = yup.object().shape({
  vehicle: vehicleInfoSchema,
  damage: damageInfoSchema,
  auction: auctionInfoSchema,
});
