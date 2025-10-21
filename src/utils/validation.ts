import { ValidationErrors, PersonalData, WorkData } from '../store/types';

export const validatePhone = (phone: string): string | undefined => {
  const cleanPhone = phone.replace(/\s/g, '');

  if (!cleanPhone) {
    return 'Поле обязательно для заполнения';
  }

  if (!/^0\d{9}$/.test(cleanPhone)) {
    return 'Неверный формат телефона (должен быть 0XXX XXX XXX)';
  }

  return undefined;
};

export const validateFirstName = (firstName: string): string | undefined => {
  if (!firstName.trim()) {
    return 'Поле обязательно для заполнения';
  }

  if (firstName.trim().length < 2) {
    return 'Имя должно содержать минимум 2 символа';
  }

  if (/\d/.test(firstName)) {
    return 'Имя не должно содержать цифры';
  }

  return undefined;
};

export const validateLastName = (lastName: string): string | undefined => {
  if (!lastName.trim()) {
    return 'Поле обязательно для заполнения';
  }

  if (lastName.trim().length < 2) {
    return 'Фамилия должна содержать минимум 2 символа';
  }

  if (/\d/.test(lastName)) {
    return 'Фамилия не должна содержать цифры';
  }

  return undefined;
};

export const validateGender = (gender: string): string | undefined => {
  if (!gender) {
    return 'Выберите ваш пол';
  }

  return undefined;
};

export const validateWorkplace = (workplace: string): string | undefined => {
  if (!workplace) {
    return 'Выберите место работы';
  }

  return undefined;
};

export const validateAddress = (address: string): string | undefined => {
  if (!address.trim()) {
    return 'Поле обязательно для заполнения';
  }

  if (address.trim().length < 5) {
    return 'Адрес должен содержать минимум 5 символов';
  }

  return undefined;
};

export const validateStep1 = (data: PersonalData): ValidationErrors => {
  const errors: ValidationErrors = {};

  const phoneError = validatePhone(data.phone);
  if (phoneError) errors.phone = phoneError;

  const firstNameError = validateFirstName(data.firstName);
  if (firstNameError) errors.firstName = firstNameError;

  const lastNameError = validateLastName(data.lastName);
  if (lastNameError) errors.lastName = lastNameError;

  const genderError = validateGender(data.gender);
  if (genderError) errors.gender = genderError;

  return errors;
};

export const validateStep2 = (data: WorkData): ValidationErrors => {
  const errors: ValidationErrors = {};

  const workplaceError = validateWorkplace(data.workplace);
  if (workplaceError) errors.workplace = workplaceError;

  const addressError = validateAddress(data.address);
  if (addressError) errors.address = addressError;

  return errors;
};

export const hasErrors = (errors: ValidationErrors): boolean => {
  return Object.keys(errors).length > 0;
};
