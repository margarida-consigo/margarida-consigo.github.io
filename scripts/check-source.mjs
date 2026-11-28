import { readFileSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');
const hero = read('src/components/Hero.astro');
const homeCv = read('src/components/Curriculo.astro');
const cvData = read('src/data/curriculo.ts');
const fullCv = read('src/pages/curriculo.astro');
const header = read('src/components/Header.astro');
const footer = read('src/components/Footer.astro');
const mobile = read('src/styles/site.css');
const layout = read('src/layouts/BaseLayout.astro');
const script = read('src/scripts/site.js');
const navigation = read('src/scripts/navigation.js');
const contact = read('src/scripts/contact.js');
const headings = read('src/components/SectionHeading.astro');
const portfolio = read('src/components/Portfolio.astro');
const opportunities = read('src/components/Oportunidades.astro');
const header = read('src/components/Header.astro');
const footer = read('src/components/Footer.astro');
const checks = [
  [!hero.includes('Conheça o percurso, descubra possibilidades de colaboração e encontre o melhor ponto de partida para uma conversa.'), 'Frase anteriormente removida continua ausente'],
  [hero.includes('Uma marca pessoal. Diferentes oportunidades.'), 'Mensagem da marca preservada no mobile'],
  [mobile.includes('.hero-art { display: none !important; }'), 'Composição mobile permanece oculta'],
  [hero.includes('href="/curriculo/"') && header.includes('href="/curriculo/"'), 'Navegação para o currículo independente'],
  [homeCv.includes('href="/curriculo/"') && homeCv.includes('cvSections[0]'), 'Homepage apresenta só destaques da fonte comum'],
  [fullCv.includes('cvSections.map') && fullCv.includes('resume-entries'), 'Página detalhada usa a mesma fonte curricular'],
  [cvData.includes('Lar Magnólia') && cvData.includes('09/2017 – 05/2020'), 'Experiência documentada'],
  [cvData.includes('Gestão Integrada de Recursos Humanos') && cvData.includes('Centro Educacional de Lisboa'), 'Formações documentadas'],
  [!/(?:\+351\s*)?9\d{8}\b/.test(cvData + fullCv + homeCv) && !/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(cvData + fullCv + homeCv), 'Não publicar contactos do PDF por omissão'],
  [footer.includes('href="/"') && footer.includes('src="/assets/'), 'Rodapé funciona na subpágina'],
  [layout.includes('noindex,follow') && layout.includes('Astro.url.pathname'), 'Metadados e canonical próprios de cada página'],
  [layout.includes("import '../styles/site.css'") && !layout.includes('href="/styles.css"') && !layout.includes('/script.js'), 'Astro otimiza CSS e JS globais'],
  [mobile.includes('Boutique Relacional 2.3') && mobile.includes('.hero-art { display: none !important; }'), 'Estilos aprovados preservados em cascata'],
  [script.includes("initNavigation();") && script.includes("initContact();"), 'Inicialização modular no navegador'],
  [navigation.includes('aria-expanded') && navigation.includes('IntersectionObserver'), 'Menu e navegação acessível'],
  [contact.includes('Nenhum dado foi enviado.') && !/(fetch\\(|XMLHttpRequest|sendBeacon)/.test(contact), 'Mensagens locais sem envio de dados'],
  [headings.includes('class="section-heading-row"') && portfolio.includes('<SectionHeading') && opportunities.includes('<SectionHeading'), 'Cabeçalhos editoriais reutilizados'],
  [header.includes('<BrandImage') && footer.includes('<BrandImage'), 'Marca partilhada pelo cabeçalho e rodapé'],
];
let failures = 0;
for (const [ok,description] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'}: ${description}`);
  if(!ok) failures++;
}
if(failures) process.exitCode = 1;
