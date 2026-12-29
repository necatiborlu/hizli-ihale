import * as yup from 'yup';

// Ortak doğrulama mesajları
export const validationMessages = {
  required: 'Bu alan zorunludur.',
  email: 'Geçerli bir e-posta adresi giriniz.',
  minPassword: 'Şifreniz en az 6 karakter olmalıdır.',
  passwordMatch: 'Şifreler birbiriyle eşleşmiyor.',
  phone: 'Geçerli bir telefon numarası giriniz.',
};

// Login Form Schema
export const loginSchema = yup.object().shape({
  loginId: yup.string().required(validationMessages.required),
  loginPass: yup.string().required(validationMessages.required),
});

export type LoginFormValues = yup.InferType<typeof loginSchema>;

// Register Step 1 Schema
export const registerStep1Schema = yup.object().shape({
  kayitTipi: yup.string().oneOf(['telefon', 'eposta']).required(),
  ad: yup.string().required(validationMessages.required),
  soyad: yup.string().required(validationMessages.required),
  bayiIsmi: yup.string().optional(),
  telefon: yup.string().when('kayitTipi', {
    is: 'telefon',
    then: (schema) => schema.required(validationMessages.required).min(10, validationMessages.phone),
    otherwise: (schema) => schema.optional(),
  }),
  eposta: yup.string().when('kayitTipi', {
    is: 'eposta',
    then: (schema) => schema.required(validationMessages.required).email(validationMessages.email),
    otherwise: (schema) => schema.optional(),
  }),
  sifre: yup.string().required(validationMessages.required).min(6, validationMessages.minPassword),
  sifreTekrar: yup.string()
    .required(validationMessages.required)
    .oneOf([yup.ref('sifre')], validationMessages.passwordMatch),
  sozlesmeKabul: yup.boolean().oneOf([true], 'Sözleşmeyi kabul etmelisiniz.').required(),
});

export type RegisterStep1FormValues = {
  kayitTipi: 'telefon' | 'eposta';
  ad: string;
  soyad: string;
  bayiIsmi?: string;
  telefon?: string;
  eposta?: string;
  sifre: string;
  sifreTekrar: string;
  sozlesmeKabul: boolean;
};
