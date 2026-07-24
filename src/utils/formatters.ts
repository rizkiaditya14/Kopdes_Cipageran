export const formatIDR = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const createWhatsAppLink = (phone: string = "+6281234567890", message: string): string => {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
};

export const calculateDiscountPrice = (price: number, discountPercentage: number): number => {
  return Math.round(price * (1 - discountPercentage / 100));
};
