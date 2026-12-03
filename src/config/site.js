// Central, editable contact config. Values come from .env (see .env.example). Empty = "to be added".
const e = import.meta.env;
export const site = {
  name: 'Sukhiva Healthcare',
  phone: e.VITE_PHONE || '',
  whatsapp: e.VITE_WHATSAPP || '',
  email: e.VITE_EMAIL || '',
  address: e.VITE_ADDRESS || '',
  serviceLocations: e.VITE_SERVICE_LOCATIONS || '',
  mapsEmbedUrl: e.VITE_MAPS_EMBED_URL || '',
  formEndpoint: e.VITE_FORM_ENDPOINT || '',
  social: { Instagram: e.VITE_INSTAGRAM || '', Facebook: e.VITE_FACEBOOK || '', LinkedIn: e.VITE_LINKEDIN || '', YouTube: e.VITE_YOUTUBE || '' },
};
export const nav = [
  { label: 'About Us', to: '/about' }, { label: 'Services', to: '/services' },
  { label: 'Our Caregivers', to: '/caregivers' }, { label: 'Blog', to: '/blog' }, { label: 'Contact Us', to: '/contact' },
];
