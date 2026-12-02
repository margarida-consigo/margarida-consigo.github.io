import { readFileSync, existsSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');
const paths = {
  layout: 'src/layouts/BaseLayout.astro',
  header: 'src/components/Header.astro',
  footer: 'src/components/Footer.astro',
  brand: 'src/components/BrandImage.astro',
  artwork: 'src/components/HeroArtwork.astro',
  heroPt: 'src/components/Hero.astro',
  heroEn: 'src/components/HeroEn.astro',
  aboutPt: 'src/components/Sobre.astro',
  aboutEn: 'src/components/SobreEn.astro',
  cvPt: 'src/components/Curriculo.astro',
  cvEn: 'src/components/CurriculoEn.astro',
  resumePt: 'src/pages/curriculo.astro',
  resumeEn: 'src/pages/en/resume.astro',
  contactPt: 'src/components/Contacto.astro',
  contactEn: 'src/components/ContactoEn.astro',
  ptHome: 'src/pages/index.astro',
  enHome: 'src/pages/en/index.astro',
  error: 'src/pages/404.astro',
  css: 'src/styles/site.css',
  brandCss: 'src/styles/header-logo.css',
  contactCss: 'src/styles/contact-accessibility.css',
  routes: 'src/i18n/routes.ts',
  mono: 'public/assets/margarida-monograma.svg',
  horizontal: 'public/assets/margarida-horizontal.svg',
  sitemap: 'public/sitemap.xml',
  robots: 'public/robots.txt',
  navigation: 'src/scripts/navigation.js',
  top: 'src/scripts/back-to-top.js'
};
const files = Object.fromEntries(Object.entries(paths).map(([name, path]) => [name, read(path)]));
const markup = [
  'layout','header','footer','brand','artwork','heroPt','heroEn','aboutPt','aboutEn',
  'cvPt','cvEn','resumePt','resumeEn','contactPt','contactEn','ptHome','enHome','error'
].map(k => files[k]).join('\n');
const checks = [
  [markup.includes('Margarida Carvalho') && !/Isabel Carvalho|Isabel's|da Isabel|About Isabel|ISABEL CARVALHO/i.test(markup), 'Identidade Margarida em todas as páginas e sem referência pública anterior'],
  [files.brand.includes('margarida-horizontal.svg') && files.brand.includes('margarida-monograma.svg') && !files.brand.includes('logo-branco.png'), 'Logo horizontal e monograma MC utilizados de forma responsiva'],
  [files.mono.includes('viewBox="0 0 378 249"') && files.mono.includes('#5A1F2B') && files.mono.includes('#D4A353'), 'Monograma MC com proporções e cores do manual'],
  [files.horizontal.includes('viewBox="0 0 840 192"') && files.horizontal.includes('#5A1F2B') && files.horizontal.includes('#D4A353'), 'Assinatura horizontal Margarida em duas cores'],
  [files.brandCss.includes('brightness(0) invert(1)') && files.brandCss.includes('max-width: 620px') && files.brandCss.includes('width: 62px'), 'Versão branca em fundo escuro e símbolo compacto no mobile'],
  [files.artwork.includes('src="/assets/margarida-monograma.svg"') && files.artwork.includes('Monograma MC'), 'Cartão com o novo monograma MC'],
  [files.heroPt.includes('<HeroArtwork locale="pt" />') && files.heroEn.includes('<HeroArtwork locale="en" />'), 'Composição da marca partilhada em português e inglês'],
  [files.layout.includes('Margarida Carvalho') && files.layout.includes('margarida-monograma.svg') && !files.layout.includes('favicon-48.png'), 'Metadados e favicon MC atualizados'],
  [files.header.includes('Margarida Carvalho') && files.footer.includes('Margarida Carvalho'), 'Cabeçalho e rodapé com nome profissional atualizado'],
  [files.cvPt.includes('<span>MC</span>') && files.cvEn.includes('<span>MC</span>'), 'Monograma MC em ambos os resumos de percurso'],
  [!files.resumePt.includes('Lar Magnólia') && !files.resumeEn.includes('Lar Magnólia') && !existsSync('src/data/curriculo.ts') && !existsSync('src/data/resume.en.ts'), 'Dados curriculares antigos não são atribuídos a Margarida'],
  [files.resumePt.includes('em atualização') && files.resumeEn.includes('being reviewed'), 'Páginas de percurso indicam atualização e validação pendentes'],
  [files.contactPt.includes('margarida.consigo@gmail.com') && files.contactEn.includes('margarida.consigo@gmail.com') && files.contactPt.includes('Margarida Carvalho') && files.contactEn.includes('Margarida Carvalho'), 'Contacto real e assuntos de e-mail atualizados PT/EN'],
  [!files.ptHome.includes('Portfolio') && !files.enHome.includes('Portfolio'), 'Sem projetos demonstrativos apresentados como portefólio real'],
  [files.routes.includes("home: '/en/'") && files.routes.includes("resume: '/en/resume/'"), 'URLs PT principais e EN /en/ preservados'],
  [files.layout.includes('hreflang="en"') && files.layout.includes('hreflang="pt-PT"') && files.layout.includes('noindex,follow'), 'Idiomas e política de indexação mantidos'],
  [files.error.includes('sectionLinksToHome={true}') && files.navigation.includes('toggle.focus()'), 'Navegação 404 e acessibilidade mobile preservadas'],
  [files.top.includes('window.scrollTo') && files.top.includes('reducedMotion.matches'), 'Botão flutuante continua funcional e respeita movimento reduzido'],
  [files.sitemap.includes('/en/resume/') && files.robots.includes('Sitemap:'), 'Sitemap e robots permanecem coerentes'],
  [files.css.includes('.hero-art { display: none !important; }'), 'Composição do hero continua oculta nos ecrãs mobile aprovados'],
  [!existsSync('public/assets/logo-branco.png') && !existsSync('public/assets/logo-horizontal.png') && !existsSync('public/assets/monograma.png') && !existsSync('public/assets/favicon-48.png'), 'Recursos legados IC removidos da publicação'],
];
let failures = 0;
for (const [valid, description] of checks) {
  console.log(`${valid ? 'PASS' : 'FAIL'}: ${description}`);
  if (!valid) failures++;
}
if (failures) process.exitCode = 1;
