export const formatPhone = (value) => {
  const digits = (value || '').replace(/\D/g, '').slice(0, 11);
  const parts = [];
  if (digits.length > 0) parts.push('+7 ');
  if (digits.length >= 1) parts.push('(' + digits.slice(1, 4));
  if (digits.length >= 4) parts.push(') ' + digits.slice(4, 7));
  if (digits.length >= 7) parts.push('-' + digits.slice(7, 9));
  if (digits.length >= 9) parts.push('-' + digits.slice(9, 11));
  return parts.join('');
};

export const validators = {
  email: (value) => /\S+@\S+\.\S+/.test(value || ''),
  phone: (value) => (value || '').replace(/\D/g, '').length === 11,
  required: (value) => (value || '').trim().length > 0,
};

export const statusLabels = {
  pending: 'Ожидает оплаты',
  paid: 'Оплачен',
  preparing: 'Готовится',
  delivered: 'Доставлен',
  canceled: 'Отменён',
  confirmed: 'Подтверждён',
  active: 'Активен',
  inactive: 'Неактивен',
};

export const statusLabel = (status) => statusLabels[status] || status;
