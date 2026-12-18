export const COMMENT_SOFT_LIMIT = 200;

export function validatePriceRange(minPrice, maxPrice) {
  const hasMin = minPrice !== '' && minPrice !== null;
  const hasMax = maxPrice !== '' && maxPrice !== null;

  const min = hasMin ? Number(minPrice) : null;
  const max = hasMax ? Number(maxPrice) : null;

  if (hasMin && (Number.isNaN(min) || min < 0)) {
    return 'Минимальная цена не может быть отрицательной';
  }
  if (hasMax && (Number.isNaN(max) || max < 0)) {
    return 'Максимальная цена не может быть отрицательной';
  }
  if (hasMin && hasMax && min > max) {
    return 'Цена «от» не может быть больше цены «до»';
  }
  return '';
}

export function validateOrderForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Введите ФИО получателя';
  } else if (values.fullName.trim().length < 3) {
    errors.fullName = 'ФИО должно содержать минимум 3 символа';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Введите адрес электронной почты';
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Введите корректный email (например, anna@mail.ru)';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Введите номер телефона';
  } else if (digitsOnly.length < 10) {
    errors.phone = 'Номер телефона должен содержать минимум 10 цифр';
  }

  if (values.deliveryType === 'courier' && !values.address.trim()) {
    errors.address = 'Укажите адрес доставки для курьера';
  }

  return errors;
}
