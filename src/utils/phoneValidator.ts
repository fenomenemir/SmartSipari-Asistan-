export interface PhoneValidationResult {
  isValid: boolean;
  formatted: string;
  errorMessage?: string;
}

export function validateTurkishPhone(phoneInput: string, isOptional: boolean = false): PhoneValidationResult {
  const trimmed = phoneInput.trim();
  if (isOptional && trimmed === '') {
    return { isValid: true, formatted: '' };
  }

  // Remove non-digit characters
  const digits = trimmed.replace(/\D/g, '');

  let normalized = digits;
  if (normalized.startsWith('90')) {
    normalized = normalized.slice(2);
  }
  if (normalized.startsWith('0')) {
    normalized = normalized.slice(1);
  }

  // Must be 10 digits starting with '5'
  if (normalized.length !== 10 || !normalized.startsWith('5')) {
    return {
      isValid: false,
      formatted: phoneInput,
      errorMessage: 'Lütfen geçerli bir cep telefonu numarası giriniz. Numaranız 05XX ile başlamalı ve 11 haneli olmalıdır (Örn: 0535 392 48 10).',
    };
  }

  // Format as 05XX XXX XX XX
  const formatted = `0${normalized.slice(0, 3)} ${normalized.slice(3, 6)} ${normalized.slice(6, 8)} ${normalized.slice(8, 10)}`;

  return {
    isValid: true,
    formatted,
  };
}
