import { PersonalData, AddressData, PaymentData } from '@/types';

export function validatePersonalData(
  data: Partial<PersonalData>
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim().length === 0) {
    errors.name = 'El nombre es obligatorio';
  } else if (data.name.trim().length < 3) {
    errors.name = 'El nombre debe tener al menos 3 caracteres';
  }

  if (!data.email || data.email.trim().length === 0) {
    errors.email = 'El email es obligatorio';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'El email no es válido';
  }

  if (!data.phone || data.phone.trim().length === 0) {
    errors.phone = 'El teléfono es obligatorio';
  } else if (!/^\d{7,10}$/.test(data.phone.replace(/\s|-/g, ''))) {
    errors.phone = 'El teléfono no es válido (7-10 dígitos)';
  }

  return errors;
}

export function validateAddressData(
  data: Partial<AddressData>
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.department || data.department.trim().length === 0) {
    errors.department = 'El departamento es obligatorio';
  }

  if (!data.city || data.city.trim().length === 0) {
    errors.city = 'La ciudad es obligatoria';
  }

  if (!data.address || data.address.trim().length === 0) {
    errors.address = 'La dirección es obligatoria';
  } else if (data.address.trim().length < 5) {
    errors.address = 'La dirección debe tener al menos 5 caracteres';
  }

  // Postal code is optional, but validate if provided
  if (data.postalCode && !/^\d{4,6}$/.test(data.postalCode.replace(/\s|-/g, ''))) {
    errors.postalCode = 'El código postal no es válido';
  }

  return errors;
}

export function validatePaymentData(
  data: Partial<PaymentData>
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.cardholderName || data.cardholderName.trim().length === 0) {
    errors.cardholderName = 'El nombre del titular es obligatorio';
  } else if (data.cardholderName.trim().length < 3) {
    errors.cardholderName = 'El nombre debe tener al menos 3 caracteres';
  }

  if (!data.cardNumber || data.cardNumber.trim().length === 0) {
    errors.cardNumber = 'El número de tarjeta es obligatorio';
  } else {
    const cleaned = data.cardNumber.replace(/\s|-/g, '');
    if (!/^\d{13,19}$/.test(cleaned)) {
      errors.cardNumber = 'El número de tarjeta no es válido';
    }
  }

  if (!data.expiryDate || data.expiryDate.trim().length === 0) {
    errors.expiryDate = 'La fecha de expiración es obligatoria';
  } else {
    if (!/^\d{2}\/\d{2}$/.test(data.expiryDate)) {
      errors.expiryDate = 'Formato inválido (MM/YY)';
    } else {
      const [month, year] = data.expiryDate.split('/');
      const m = parseInt(month, 10);
      if (m < 1 || m > 12) {
        errors.expiryDate = 'Mes inválido';
      }
    }
  }

  if (!data.cvv || data.cvv.trim().length === 0) {
    errors.cvv = 'El CVV es obligatorio';
  } else if (!/^\d{3,4}$/.test(data.cvv)) {
    errors.cvv = 'El CVV debe tener 3 o 4 dígitos';
  }

  return errors;
}

export function isPersonalDataValid(data: Partial<PersonalData>): boolean {
  return Object.keys(validatePersonalData(data)).length === 0;
}

export function isAddressDataValid(data: Partial<AddressData>): boolean {
  return Object.keys(validateAddressData(data)).length === 0;
}

export function isPaymentDataValid(data: Partial<PaymentData>): boolean {
  return Object.keys(validatePaymentData(data)).length === 0;
}
