import { readFileSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');
const hero = read('src/components/Hero.astro');
const homeCv = read('src/components/Curriculo.astro');
const cvData = read('src/data/curriculo.ts');
const fullCv = read('src/pages/curriculo.astro');
const header = read('src/components/Header.astro');
const footer = read('src/components/Footer.astro');
const mobile = read('public/ajuste-mobile-v2-2.css');
const layout = read('src/layouts/BaseLayout.astro');
const checks = [
  [!hero.includes('Conheça o percurso, descubra possibilidades de colaboração e encontre o melhor ponto de partida para uma conversa.'), 'Frase anteriormente removida continua ausente'],
  [hero.includes('Uma marca pessoal. Diferentes oportunidades.'), 'Mensagem da marca preservada no mobile'],
  [mobile.includes('.hero-art { display: none !important; }'), 'Composição mobile permanece oculta'],
  [hero.includes('href="/curriculo/"') && header.includes('href="/curriculo/"'), 'Navegação para o currículo independente'],
  [homeCv.includes('href="/curriculo/"') && homeCv.includes('cvSections[0]'), 'Homepage apresenta só destaques da fonte comum'],
  [fullCv.includes('cvSections.map') && fullCv.includes('resume-entries'), 'Página detalhada usa a mesma fonte curricular'],
  [cvData.includes('Lar Magnólia') && cvData.includes('09/2017 – 05/2020'), 'Experiência documentada'],
  [cvData.includes('Gestão Integrada de Recursos Humanos') && cvData.includes('Centro Educacional de Lisboa'), 'Formações documentadas'],
  [!/(?:\\+351\\s*)?9\\d{8}\\b/.test(cvData + fullCv + homeCv) && !/[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}/i.test(cvData + fullCv + homeCv), 'Não publicar contactos do PDF por omissão'],
  [footer.includes('href="/"') && footer.includes('src="/assets/'), 'Rodapé funciona na subpágina'],
  [layout.includes('noindex,follow') && layout.includes('Astro.url.pathname'), 'Metadados e canonical próprios de cada página'],
];
let failures = 0;
for (const [ok,description] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'}: ${description}`);
  if(!ok) failures++;
}
if(failures) process.exitCode = 1;
