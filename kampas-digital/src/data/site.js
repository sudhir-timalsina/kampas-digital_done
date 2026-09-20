export const site = {
  name: 'KAMPAS DIGITAL',
  tagline: 'Technology. Creativity. Possibility.',
  phone: '+977 9748417925',
  phoneHref: 'tel:+9779748417925',
  whatsappNumber: '9779748417925',
  address: 'Putalisadak, Kathmandu, Nepal',
  url: 'https://kampasdigital.com',
};

export function waLink(message) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Courses', href: '/courses' },
  { label: 'Contact', href: '/contact' },
];
