import { readFileSync, readdirSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');
const hero = read('src/components/Hero.astro');
const cv = read('src/components/Curriculo.astro');
const page = read('src/pages/index.astro');
const mobile = read('public/ajuste-mobile-v2-2.css');
const layout = read('src/layouts/BaseLayout.astro');
const checks = [
  [!hero.includes('Conheça o percurso, descubra possibilidades de colaboração e encontre o melhor ponto de partida para uma conversa.'), 'Frase removida'],
  [hero.includes('Uma marca pessoal. Diferentes oportunidades.'), 'Mensagem mobile preservada'],
  [mobile.includes('.hero-art { display: none !important; }'), 'Composição mobile oculta'],
  [cv.includes('Lar Magnólia') && cv.includes('09/2017 – 05/2020'), 'Experiência do currículo'],
  [cv.includes('Gestão Integrada de Recursos Humanos'), 'Formação modular'],
  [!page.includes('923032890') && !cv.includes('carvalhoisabel14@gmail.com'), 'Contactos não publicados sem validação'],
  [layout.includes('noindex,follow'), 'Pré-visualização ainda não indexável'],
];
let failures = 0;
for (const [ok,description] of checks) {console.log(`${ok ? 'PASS' : 'FAIL'}: ${description}`); if (!ok) failures++}
if(failures) process.exitCode = 1;
