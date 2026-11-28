# Isabel Carvalho — Website em Astro

Website estático e acessível para GitHub Pages, baseado na identidade visual **Boutique Relacional 2.3** aprovada.

## Desenvolvimento

Requer Node.js 24 (ou versão compatível com Astro 7) e npm.

```bash
npm install
npm run check:source
npm run dev
npm run build
```

A saída da compilação é `dist/`. O website publicado é `https://margarida-consigo.github.io/`.

## Estrutura

- `src/layouts/BaseLayout.astro` — metadados e recursos comuns.
- `src/components/` — secções independentes do website, incluindo `Curriculo.astro`.
- `src/pages/index.astro` — composição da página inicial.
- `public/` — recursos estáticos e CSS/JS originais, sem alterações estruturais ao design.
- `.github/workflows/astro.yml` — compilação e publicação pelo GitHub Actions.

## Currículo

A área do currículo baseia-se no documento fornecido: **Lar Magnólia (09/2017–05/2020), 12.º ano no IEFP (02/2016–01/2017), formação modular de 2021 e formação de 2023**. Não foram inventadas experiências posteriores. Nome público: Isabel Carvalho.

O documento contém telefone, e-mail e fotografia pessoal, mas esses dados **não foram publicados automaticamente**. A ativação dos contactos exige confirmação expressa. O PDF original não foi incluído no repositório.

## Decisões visuais preservadas

- Composição com monograma no desktop.
- Composição gráfica ocultada em mobile até 620 px.
- A frase «Uma marca pessoal. Diferentes oportunidades.» mantém-se após os botões em mobile.
- A frase de apresentação indicada para remoção foi eliminada.
- Paleta e recursos visuais da identidade existente.

## Publicação

1. Criar/validar a PR da migração.
2. Confirmar CI Astro verde (a instalação de dependências necessita de acesso ao npm no GitHub Actions).
3. Fazer merge em `main` após revisão.
4. Em Settings → Pages, selecionar **GitHub Actions** como origem. O fluxo `astro.yml` publica `dist/` no Pages.
5. A página tem `noindex,follow` enquanto o conteúdo público continua em evolução.

O código principal é estático: nenhum servidor, API ou envio automático de dados pessoais.

## Organização curricular

- **Homepage** (`/`): mostra três destaques essenciais (experiência, escolaridade e formação) e um acesso ao currículo completo.
- **Currículo** (`/curriculo/`): apresenta experiência, escolaridade, formação complementar e formação modular em cartões consistentes.
- **Fonte de dados** (`src/data/curriculo.ts`): dados transcritos do currículo fornecido. As duas páginas reutilizam a mesma fonte, para evitar informações divergentes.
- **Estilos** (`src/styles/curriculo.css`): apresentação responsiva da página dedicada, preservando a Boutique Relacional 2.3.

O PDF de origem, o número de telefone e o e-mail nele presentes não foram colocados no repositório. As informações do percurso posterior a 2020 precisam de confirmação antes de serem adicionadas.
