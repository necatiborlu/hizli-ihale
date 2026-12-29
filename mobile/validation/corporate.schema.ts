import * as yup from 'yup';
import { validationMessages } from './auth.schema';

export const corporateSchema = yup.object().shape({
  firmaAdi: yup.string().required(validationMessages.required),
  vergiNumarasi: yup.string()
    .required(validationMessages.required)
    .matches(/^[0-9]{10}$/, 'Vergi numarası 10 haneli olmalıdır.'),
  vergiDairesi: yup.string().required(validationMessages.required),
  yetkiBelgeNo: yup.string().required(validationMessages.required),
  yetkiBelgeAdi: yup.string().required(validationMessages.required),
});

export type CorporateFormValues = {
  firmaAdi: string;
  vergiNumarasi: string;
  vergiDairesi: string;
  yetkiBelgeNo: string;
  yetkiBelgeAdi: string;
};
