import * as yup from 'yup';
import { validationMessages } from './auth.schema';

export const representativeSchema = yup.object().shape({
  temsilciAdSoyad: yup.string().required(validationMessages.required),
  temsilciEposta: yup.string().email(validationMessages.email).optional(),
  temsilciTelefon: yup.string().required(validationMessages.required).min(10, validationMessages.phone),
});

export type RepresentativeFormValues = {
  temsilciAdSoyad: string;
  temsilciEposta?: string;
  temsilciTelefon: string;
};
