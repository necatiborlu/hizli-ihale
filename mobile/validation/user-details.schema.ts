import * as yup from 'yup';

export const userDetailsSchema = yup.object().shape({
  isimSoyisim: yup.string().required('İsim Soyisim zorunludur.'),
  firmaAdi: yup.string().required('Firma adı zorunludur.'),
  vergiNo: yup.string().required('Vergi numarası zorunludur.'),
  telefon: yup.string().required('Telefon numarası zorunludur.'),
  eposta: yup.string().email('Geçerli bir e-posta giriniz.').required('E-posta zorunludur.'),
  adres: yup.string().required('Adres zorunludur.'),
  yetkiBelgeNo: yup.string().nullable(),
  vergiLevhasi: yup.array().of(yup.string()).nullable(),
});
