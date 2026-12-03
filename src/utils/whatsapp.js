import { WA_NUMBER } from '../config';
import { getCategory } from '../data/products';

/** Returns a wa.me link that opens WhatsApp with a prefilled message. */
export function getWhatsAppLink(message = '') {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const formatPrice = (price) =>
  typeof price === 'number' ? `₹${price.toLocaleString('en-IN')}` : `₹${price}`;

export function productEnquiryMessage(product) {
  return `Hi Kinari! I'm interested in ${product.name} (${formatPrice(product.price)}). Is it available in size __?`;
}

export function wishlistMessage(products) {
  const lines = products.map((p, i) => `${i + 1}. ${p.name} (${getCategory(p.category)?.label ?? p.category}) - ${formatPrice(p.price)}`);
  return [
    'Hi Kinari! Here is my wishlist:',
    ...lines,
    '',
    'Could you tell me which sizes are available? My size is __.',
  ].join('\n');
}

export function contactMessage({ name, email, message }) {
  const who = email ? `${name} (${email})` : name;
  return `Hi Kinari! I'm ${who}. ${message}`;
}
