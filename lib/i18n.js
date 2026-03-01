import ar from '@/content/translations/ar';
import en from '@/content/translations/en';

const dictionaries = { ar, en };

export function getDictionary(locale) {
  return dictionaries[locale] || dictionaries.ar;
}

export function getDirection(locale) {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export const locales = ['ar', 'en'];
export const defaultLocale = 'ar';
