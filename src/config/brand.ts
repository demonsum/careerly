export const BRAND_CONFIG = {
  name: process.env.NEXT_PUBLIC_APP_NAME || 'CAREERLY',
  shortName: 'CRL',
  defaultLocale: 'tr' as const,
  supportedLocales: ['tr', 'en'] as const,
  careerRules: {
    startAge: 18,
    retirementAge: 38,
    transferIntervals: [1, 2, 3, 5] as const,
  },
} as const;

export type SupportedLocale = (typeof BRAND_CONFIG.supportedLocales)[number];