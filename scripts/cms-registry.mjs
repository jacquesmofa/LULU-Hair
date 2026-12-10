/**
 * Which content files appear in the two website editors (Pages CMS + Sveltia at /admin),
 * under which heading, with friendly labels. Field TYPES are worked out from the JSON itself
 * by scripts/cms-config.mjs. Adding content: new src/content/<...>.json (top level must be an
 * object) → entry below → "npm run cms:config" → commit all.
 */
export const SITE = {
  url: 'https://luluhair.ca',
  repo: 'jacquesmofa/LULU-Hair',
  logo: '',
};

export const GROUPS = [
  { name: 'often', label: '1. Styles, prices and photos' },
  { name: 'settings', label: '2. Salon details, booking, menu, Google' },
  { name: 'pages', label: '3. Page text (French and English)' },
];

export const ENTRIES = [
  { group: 'often', name: 'services', label: 'Styles & prices (all categories)', file: 'src/content/services.json',
    description: 'Each style has a French and an English name, a time in minutes and a price. Leave the price empty for "by quote". "setmore" is the style\'s code in the booking app (for direct booking links).' },
  { group: 'often', name: 'gallery', label: 'Gallery photos', file: 'src/content/gallery.json',
    description: 'Lulu\'s own photos. The first photos also turn in the home page mirror.' },

  { group: 'settings', name: 'site', label: 'Salon details: phone, WhatsApp, addresses, hours, booking link', file: 'src/content/site.json',
    description: 'Empty lines stay hidden. booking.url = the booking page; booking.serviceUrl = the link for one style ({id} is replaced by the style\'s setmore code).' },
  { group: 'settings', name: 'seo', label: 'Google and sharing: page titles, descriptions', file: 'src/content/seo.json',
    description: 'What Google, Facebook, WhatsApp and Instagram show. Titles under 65 characters, descriptions 120–160.' },

  { group: 'pages', name: 'fr', label: 'All page text in French', file: 'src/content/i18n/fr.json' },
  { group: 'pages', name: 'en', label: 'All page text in English', file: 'src/content/i18n/en.json' },
];

export const FIELD_HINTS = {
  hero: { label: 'Top of the page' },
  kicker: { label: 'Small label above the heading' },
  heading: { label: 'Heading' },
  title: { label: 'Title' },
  text: { label: 'Text', type: 'text' },
  image: { label: 'Photo', description: 'Wide landscape photo. Upload, or paste a Cloudinary address.' },
  imageAlt: { label: 'Photo description (read aloud to blind visitors)' },
  photos: { label: 'Photos' },
  src: { label: 'Photo', type: 'image' },
  alt: { label: 'Photo description' },
  albums: { label: 'Albums' },
  slug: { label: 'Web address name', description: 'Lower case, words joined by dashes, e.g. summer-camp-2026. Do not change once published.' },
  note: { label: 'Small note' },
  contact: { label: 'Contact details' },
  web3formsKey: { label: 'Web3Forms access key', description: 'From web3forms.com (free). Empty = forms open the visitor\'s email app.' },
  socials: { label: 'Social media links', description: 'Paste the full https:// address. Empty = hidden.' },
  url: { label: 'Address (https://…)' },
  icon: { label: 'Icon name', description: 'Remix icon name, e.g. ri-facebook-fill' },
  items: { label: 'Items' },
  pages: { label: 'Pages' },
  path: { label: 'Page address', description: 'e.g. /about. Do not change.' },
  description: { label: 'Description', type: 'text' },
  summary: { label: 'Short summary', type: 'text' },
  points: { label: 'Points' },
  paragraphs: { label: 'Paragraphs', itemName: 'paragraph' },
  bio: { label: 'Short biography', type: 'text' },
  photo: { label: 'Photo', type: 'image' },
};
