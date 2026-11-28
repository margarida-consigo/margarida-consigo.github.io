/** Portuguese is the default site language. English lives under /en/. */
export type Locale = 'pt' | 'en';
export type SitePage = 'home' | 'resume';
export const paths: Record<Locale, Record<SitePage, string>> = {
  pt: { home: '/', resume: '/curriculo/' },
  en: { home: '/en/', resume: '/en/resume/' }
};
