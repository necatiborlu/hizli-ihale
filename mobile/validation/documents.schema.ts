import * as yup from 'yup';
import { validationMessages } from './auth.schema';

export const documentsSchema = yup.object().shape({
  yetkiBelgesiUri: yup.string().required('Yetki belgesi yüklemek zorunludur.'),
  vergiLevhasiUri: yup.string().required('Vergi levhası yüklemek zorunludur.'),
  il: yup.string().required('İl seçimi zorunludur.'),
  ilce: yup.string().required('İlçe seçimi zorunludur.'),
  detayliAdres: yup.string().required('Detaylı adres zorunludur.'),
});

export type DocumentsFormValues = {
  yetkiBelgesiUri: string;
  vergiLevhasiUri: string;
  il: string;
  ilce: string;
  detayliAdres: string;
};
