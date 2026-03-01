export const SITE_NAME = 'Future-Web';
export const SITE_URL = 'https://future-web.com';

export const NAV_LINKS = [
  { key: 'home', href: '#home', anchor: true },
  { key: 'features', href: '#features', anchor: true },
  {
    key: 'platform',
    dropdown: true,
    children: [
      { key: 'howItWorks', href: '#how-it-works', anchor: true },
      { key: 'templates', href: '#templates', anchor: true },
      { key: 'showcase', href: '#showcase', anchor: true },
    ],
  },
  { key: 'pricing', href: '#pricing', anchor: true },
  {
    key: 'more',
    dropdown: true,
    children: [
      { key: 'testimonials', href: '#testimonials', anchor: true },
      { key: 'blog', href: '#blog', anchor: true },
      { key: 'articles', href: '/articles' },
      { key: 'faq', href: '#faq', anchor: true },
      { key: 'about', href: '#about', anchor: true },
      { key: 'contact', href: '#contact', anchor: true },
    ],
  },
];

export const ACCENT_THEMES = [
  { name: 'violet', label: 'Violet', color: '#7c3aed' },
  { name: 'blue', label: 'Blue', color: '#2563eb' },
  { name: 'emerald', label: 'Emerald', color: '#059669' },
  { name: 'rose', label: 'Rose', color: '#e11d48' },
  { name: 'amber', label: 'Amber', color: '#d97706' },
  { name: 'cyan', label: 'Cyan', color: '#0891b2' },
];

export const PLAN_PRICES = {
  free: { monthly: 0, yearly: 0 },
  pro: { monthly: 29, yearly: 290 },
  business: { monthly: 79, yearly: 790 },
};
