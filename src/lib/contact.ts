import site from '../content/site.json';

/** One place for contact details: footer, contact page and structured data all read this. */
export type Contact = {
  email: string;
  phone: string;
  address: string;
  mapUrl: string;
  hours: string;
};

const c = (site as { contact: Partial<Contact> }).contact ?? {};
export const contact: Contact = {
  email: (c.email ?? '').trim(),
  phone: (c.phone ?? '').trim(),
  address: (c.address ?? '').trim(),
  mapUrl: (c.mapUrl ?? '').trim(),
  hours: (c.hours ?? '').trim(),
};
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '').replace(/^(\d{10})$/, '+1$1')}`;
export const mailHref = (email: string) => `mailto:${email}`;
export const mapHref = () =>
  contact.mapUrl || (contact.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}` : '');

export type Social = { label: string; url: string; icon: string };
export const socials: Social[] = ((site as { socials?: Social[] }).socials ?? []).filter((s) => s.url);
