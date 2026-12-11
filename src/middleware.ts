import createMiddleware from 'next-intl/middleware';
import { BRAND_CONFIG } from './config/brand';

export default createMiddleware({
  locales: BRAND_CONFIG.supportedLocales,
  defaultLocale: BRAND_CONFIG.defaultLocale,
});

export const config = {
  matcher: ['/', '/(tr|en)/:path*'],
};