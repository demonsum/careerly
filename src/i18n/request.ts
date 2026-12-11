import { getRequestConfig } from 'next-intl/server';
import { BRAND_CONFIG, SupportedLocale } from '@/config/brand';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !BRAND_CONFIG.supportedLocales.includes(locale as SupportedLocale)) {
    locale = BRAND_CONFIG.defaultLocale;
  }

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});