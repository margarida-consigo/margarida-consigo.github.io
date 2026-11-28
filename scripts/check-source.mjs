import { readFileSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');
const readAll = (...paths) => paths.map(read).join('\n');
const hero = read('src/components/Hero.astro');
const heroEn = read('src/components/HeroEn.astro');
const heroArtwork = read('src/components/HeroArtwork.astro');
const homeCv = read('src/components/Curriculo.astro');
const homeCvEn = read('src/components/CurriculoEn.astro');
const cvData = read('src/data/curriculo.ts');
const cvDataEn = read('src/data/resume.en.ts');
const fullCv = read('src/pages/curriculo.astro');
const fullCvEn = read('src/pages/en/resume.astro');
const enHome = read('src/pages/en/index.astro');
const mobile = read('src/styles/site.css');
const logoCss = read('src/styles/header-logo.css');
const aboutPt = read('src/components/Sobre.astro');
const aboutEn = read('src/components/SobreEn.astro');
const layout = read('src/layouts/BaseLayout.astro');
const script = read('src/scripts/site.js');
const navigation = read('src/scripts/navigation.js');
const contact = read('src/scripts/contact.js');
const headings = read('src/components/SectionHeading.astro');
const homePt = read('src/pages/index.astro');
const contactPt = read('src/components/Contacto.astro');
const contactEn = read('src/components/ContactoEn.astro');
const contactCss = read('src/styles/contact-accessibility.css');
const sitemap = read('public/sitemap.xml');
const robots = read('public/robots.txt');
const notFound = read('src/pages/404.astro');
const opportunities = read('src/components/Oportunidades.astro');
const header = read('src/components/Header.astro');
const footer = read('src/components/Footer.astro');
const backToTop = read('src/components/BackToTop.astro');
const backToTopCss = read('src/styles/back-to-top.css');
const backToTopScript = read('src/scripts/back-to-top.js');
const brand = read('src/components/BrandImage.astro');
const routes = read('src/i18n/routes.ts');
const checks = [
  [!hero.includes('Conheça o percurso, descubra possibilidades de colaboração e encontre o melhor ponto de partida para uma conversa.'), 'Approved removed sentence remains absent'],
  [hero.includes('Uma marca pessoal. Diferentes oportunidades.'), 'Portuguese hero statement preserved'],
  [heroEn.includes('One personal brand. Different opportunities.'), 'English statement available'],
  [hero.includes('<HeroArtwork locale="pt" />') && heroEn.includes('<HeroArtwork locale="en" />'), 'Single shared hero artwork used for PT and EN'],
  [heroArtwork.includes('<div class="paper-top" aria-hidden="true"></div>') && !heroArtwork.includes('ISABEL CARVALHO') && !heroArtwork.includes('IDENTIDADE') && !heroArtwork.includes('IDENTITY'), 'Duplicate small labels removed from top of the card'],
  [heroArtwork.includes('src="/assets/monograma.png"') && heroArtwork.includes('role="img"') && heroArtwork.includes('aria-label={illustration}') && heroArtwork.includes('alt=""'), 'Original gold monogram retained with an accessible image description'],
  [heroArtwork.includes('CONEXÕES') && heroArtwork.includes('CONNECTIONS') && heroArtwork.includes('boa ligação.') && heroArtwork.includes('good connection.'), 'Overlapping note preserved in PT and EN'],
  [logoCss.includes('.hero-art .paper-top { min-height: 11px;'), 'Blank label area keeps the approved composition spacing'],
  [mobile.includes('.hero-art { display: none !important; }'), 'Mobile hero visual remains hidden'],
  [logoCss.includes('background: transparent;') && !logoCss.includes('background: var(--cream)') && logoCss.includes('.brand-contrast-layer'), 'Transparent header without a cream plaque and with readable lettering'],
  [brand.includes('/assets/logo-horizontal.png') && brand.includes('/assets/logo-branco.png'), 'High-resolution color header logo and white footer logo'],
  [header.includes('variant="color"') && !footer.includes('variant="color"'), 'Color logo only in header'],
  [brand.includes('brand-color-lockup') && brand.includes('brand-contrast-layer'), 'Original colour artwork with a white lettering overlay'],
  [!aboutPt.includes('class="signature-block"') && !aboutEn.includes('class="signature-block"'), 'Redundant About signature removed in both locales'],
  [heroArtwork.includes('Proximidade. Confiança.<br />Propósito.') && logoCss.includes('.hero:not(.hero-en) .paper-bottom'), 'Portuguese paper wording fully shown in two lines'],
  [routes.includes("home: '/en/'") && routes.includes("resume: '/en/resume/'") && routes.includes("home: '/'") && routes.includes("resume: '/curriculo/'"), 'Four localized URL paths'],
  [header.includes('paths.en[page]') && header.includes('paths.pt[page]'), 'Equivalent language-switch destinations'],
  [header.includes('class="locale-switch" role="group"') && navigation.includes('toggle.focus()'), 'Accessible language selector and Escape menu focus restoration'],
  [header.includes('const fragment') && header.includes("href={fragment('sobre')}") && header.includes("href={fragment('contacto')}"), 'Cross-page About and Contact links remain localized'],
  [layout.includes("lang={locale === 'en' ? 'en' : 'pt-PT'}") && layout.includes('hreflang="x-default"'), 'HTML language and reciprocal alternates'],
  [layout.includes('href={canonical}') && layout.includes('noindex,follow'), 'Localized canonicals and index policy maintained'],
  [fullCv.includes('page="resume"') && fullCvEn.includes('page="resume"') && fullCvEn.includes('locale="en"'), 'Correct resume metadata on both languages'],
  [enHome.includes('locale="en"') && enHome.includes('HeroEn.astro') && enHome.includes('ContactoEn.astro'), 'Complete English home uses translated sections'],
  [homeCv.includes('cvSections[0]') && homeCvEn.includes('resumeSections[0]'), 'Curriculum summaries share their own language source'],
  [fullCvEn.includes('resumeSections.map') && cvDataEn.includes('Lar Magnólia') && cvDataEn.includes('05/2020'), 'English resume preserves documented work'],
  [cvData.includes('Gestão Integrada de Recursos Humanos') && cvDataEn.includes('Integrated Human Resources Management'), 'Training accurately translated'],
  [!/(?:\+351\s*)?9\d{8}\b/.test(readAll('src/components/CurriculoEn.astro','src/pages/en/resume.astro','src/data/resume.en.ts')) && !/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(readAll('src/components/CurriculoEn.astro','src/pages/en/resume.astro','src/data/resume.en.ts')), 'No private CV contact data published'],
  [footer.includes('<BrandImage') && footer.includes('paths[locale].home'), 'Shared footer goes to localized homepage'],
  [footer.includes('mailto:margarida.consigo@gmail.com'), 'Email contact available on every page footer'],
  [!footer.includes('class="back-top"') && !footer.includes('href="#topo"'), 'Old footer arrow removed'],
  [layout.includes('<BackToTop locale={locale} />') && layout.includes("import '../styles/back-to-top.css'"), 'Shared floating button rendered once from base layout'],
  [backToTop.includes('id="floating-back-to-top"') && backToTop.includes('type="button"') && backToTop.includes('hidden') && backToTop.includes("'Back to top'") && backToTop.includes("'Voltar ao topo'"), 'Accessible localized PT/EN control initially hidden'],
  [backToTopCss.includes('position: fixed') && backToTopCss.includes('.floating-back-to-top[hidden]') && backToTopCss.includes('env(safe-area-inset-bottom'), 'Fixed button safe on mobile and invisible near top'],
  [backToTopScript.includes("window.addEventListener('scroll'") && backToTopScript.includes("button.hidden =") && backToTopScript.includes('window.scrollTo') && backToTopScript.includes('reducedMotion.matches'), 'Scroll visibility and working reduced-motion-aware return to top'],
  [script.includes('initBackToTop();'), 'Shared client script initializes floating control'],
  [script.includes('initNavigation();') && script.includes('initContact();') && navigation.includes('Close menu'), 'Localized interactive navigation'],
  [contactPt.includes('margarida.consigo@gmail.com') && contactEn.includes('margarida.consigo@gmail.com'), 'Approved public email appears in both languages'],
  [contactPt.includes('mailto:') && contactEn.includes('mailto:') && !contactPt.includes('id="contact-form"') && !contactEn.includes('id="contact-form"'), 'Direct email links replace the nonfunctional simulated form'],
  [contact.includes('Endereço de e-mail copiado.') && contact.includes('Email address copied.') && !/fetch\(|XMLHttpRequest|sendBeacon/.test(contact), 'Accessible bilingual copy address fallback without data transmission'],
  [contactCss.includes(':focus-visible') && contactCss.includes('min-height: 44px') && contactCss.includes('min-height: 46px'), 'Keyboard focus and reachable touch controls'],
  [contactPt.includes('contact-card--minimal') && contactEn.includes('contact-card--minimal'), 'Minimal contact panel rendered in both locales'],
  [contactPt.split('>{email}</a>').length === 2 && contactEn.split('>{email}</a>').length === 2, 'Email displayed only once per contact section in each language'],
  [!contactPt.includes('contact-intents') && !contactEn.includes('contact-intents') && !contactPt.includes('contact-channel') && !contactEn.includes('contact-channel'), 'Duplicate contact chips and repeated contact block removed'],
  [contactPt.includes('Enviar e-mail') && contactEn.includes('Send an email') && contactPt.includes('data-copy-email={email}') && contactEn.includes('data-copy-email={email}'), 'One prominent email action with accessible secondary copy option'],
  [contactCss.includes('border-top: 1px solid') && contactCss.includes('background: transparent;') && contactCss.includes('grid-template-columns: 1fr;'), 'Elegant responsive contact treatment without heavy card'],
  [!homePt.includes('<Portfolio />') && !enHome.includes('<Portfolio />') && !header.includes("fragment('portfolio')"), 'No fabricated or placeholder portfolio shown publicly'],
  [!opportunities.includes('href="#portfolio"') && !read('src/components/OportunidadesEn.astro').includes('href="#portfolio"'), 'Partnership options no longer point at an empty portfolio'],
  [!homePt.includes('prototype-ribbon') && !enHome.includes('prototype-ribbon'), 'Demonstration ribbon removed from the live homepages'],
  [notFound.includes('isNotFound={true}') && layout.includes('!isNotFound'), 'Custom 404 without misleading canonical URL'],
  [notFound.includes('sectionLinksToHome={true}') && header.includes('!sectionLinksToHome'), '404 menu links point to sections on the homepage'],
  [sitemap.includes('https://margarida-consigo.github.io/en/resume/') && robots.includes('Sitemap:'), 'Four PT/EN routes prepared in XML sitemap and robots.txt'],
  [headings.includes('class="section-heading-row"') && opportunities.includes('<SectionHeading'), 'Reusable section headings maintained'],
];
let failures = 0;
for (const [ok, label] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'}: ${label}`);
  if (!ok) failures += 1;
}
if (failures) process.exitCode = 1;
