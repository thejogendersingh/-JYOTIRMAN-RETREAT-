export const RESORT = {
  name: 'Jyotirman Retreat',
  shortName: 'Jyotirman',
  businessType: 'Farmstay',
  tagline: 'Peaceful Farmstay Retreat',
  location: 'Jaisalmer, Rajasthan',
  fullAddress: 'Jyotirman Retreat Farmstay, Jaisalmer, Rajasthan, India',
  email: 'jyotirmanretreat@gmail.com',
  phoneDisplay: '+91 94615 04522',
  phoneHref: 'tel:+919461504522',
  whatsappNumber: '919461504522',
  domain: 'https://jyotirmanretreat.com',
  inventory: {
    totalRooms: 4,
    allAc: true,
  },
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESORT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
