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

- `src/layouts/BaseLayout.astro` — estrutura HTML, metadados e recursos partilhados.
- `src/pages/` — rotas `/`, `/curriculo/`, `/en/`, `/en/resume/` e página 404.
- `src/components/` — componentes e secções reutilizáveis, incluindo `BrandImage.astro` e `SectionHeading.astro`.
- `src/data/curriculo.ts` — dados curriculares partilhados pelas páginas.
- `src/styles/site.css` — CSS global consolidado na mesma ordem de cascata do design aprovado; otimizado pelo Astro.
- `src/styles/curriculo.css` — estilos específicos da página do currículo.
- `src/scripts/` — módulos de navegação, contacto local e inicialização (compilados pelo Astro).
- `public/assets/` — imagens estáticas da identidade, preservadas e a substituir pelos SVG originais quando aprovados.
- `scripts/check-source.mjs` — verificações de identidade, conteúdo, privacidade e arquitetura.
- `.github/workflows/astro.yml` — validações e compilação para GitHub Pages.

## Currículo

A área do currículo baseia-se no documento fornecido: **Lar Magnólia (09/2017–05/2020), 12.º ano no IEFP (02/2016–01/2017), formação modular de 2021 e formação de 2023**. Não foram inventadas experiências posteriores. Nome público: Isabel Carvalho.

O PDF original, o telefone e a fotografia pessoal não foram publicados. O e-mail **margarida.consigo@gmail.com** foi fornecido expressamente como contacto para o website e aparece nas versões PT e EN.

## Decisões visuais preservadas

- Composição com monograma no desktop.
- Composição gráfica ocultada em mobile até 620 px.
- A frase «Uma marca pessoal. Diferentes oportunidades.» mantém-se após os botões em mobile.
- A frase de apresentação indicada para remoção foi eliminada.
- Paleta e recursos visuais da identidade existente.

## Publicação

1. Submeter alterações à branch de revisão e confirmar os testes automatizados.
2. Integrar em `main` apenas quando a compilação e a estrutura estiverem validadas.
3. Em Settings → Pages, confirmar **GitHub Actions** como origem. O workflow publica `dist/`.
4. O website mantém `noindex,follow` até à aprovação editorial e de SEO.

O código principal é estático: nenhum servidor, API ou envio automático de dados pessoais.

## Organização curricular

- **Homepage** (`/`): mostra três destaques essenciais (experiência, escolaridade e formação) e um acesso ao currículo completo.
- **Currículo** (`/curriculo/`): apresenta experiência, escolaridade, formação complementar e formação modular em cartões consistentes.
- **Fonte de dados** (`src/data/curriculo.ts`): dados transcritos do currículo fornecido. As duas páginas reutilizam a mesma fonte, para evitar informações divergentes.
- **Estilos** (`src/styles/curriculo.css`): apresentação responsiva da página dedicada, preservando a Boutique Relacional 2.3.

O PDF original, o número de telefone e a fotografia não foram disponibilizados. O e-mail profissional aprovado aparece publicamente. As experiências posteriores a 2020 continuam por confirmar.

## Refatorização técnica

A antiga estrutura HTML/CSS/JavaScript estático foi convertida para utilização nativa da pipeline Astro: um CSS global consolidado, JavaScript modular compilado e componentes reutilizáveis. A concatenação dos estilos respeita a ordem original de cascata; não pretende alterar a identidade Boutique Relacional 2.3 nem a localização dos elementos na página.

O design, o monograma e as imagens existentes não foram redesenhados. Como as versões SVG oficiais ainda não foram fornecidas, mantemos os PNG originais da versão aprovada; o carregamento do logótipo no rodapé é diferido.

O formulário demonstrativo foi substituído por ligações `mailto:` e uma opção de copiar o endereço profissional, sem envio de mensagens pelo website. Não foram adicionadas bibliotecas de UI, integrações externas nem dependências pagas. O currículo documentado não foi alterado.

## Idiomas e identidade do cabeçalho

- **Português (principal):** `/` e `/curriculo/`.
- **English:** `/en/` e `/en/resume/`.
- A navegação tem seletor PT/EN que preserva a página equivalente, sem mudar automaticamente o idioma.
- Cada rota tem `lang`, `canonical` e `hreflang` (PT, EN e `x-default` em português). `noindex,follow` continua ativo enquanto os conteúdos estão em revisão.
- O cabeçalho usa `/assets/logo-horizontal.png` (2200 × 512), transparente e com sobreposição de lettering para contraste no fundo bordô. O rodapé continua com `/assets/logo-branco.png`. Os logótipos são recursos existentes do kit; não foram redesenhados.
- As traduções inglesas encontram-se nos componentes `*En.astro` e em `src/data/resume.en.ts`. Entidades, datas e títulos do currículo seguem os dados originais, sem inventar experiências.
- Os links `mailto:` e o botão de copiar o e-mail existem em ambas as línguas. Não existe formulário com recolha de dados.

## Revisão futura

A identidade profissional oficial permanece em português no ficheiro gráfico do logótipo. A versão inglesa traduz o conteúdo editorial, sem modificar os elementos gráficos aprovados. O endereço de e-mail indicado para contacto foi autorizado para publicação. Outros contactos, dados pessoais ou trabalhos de terceiros só devem ser divulgados após validação.

## Refinamentos de apresentação (cabeçalho e hero PT)

- O logótipo do cabeçalho já **não tem cartela creme**: utiliza o PNG colorido original, transparente, e uma sobreposição do mesmo traçado em branco apenas para nome/subtítulo, de forma a garantir contraste sobre o bordô. O monograma e o remate mantêm-se dourados. Não há redesenho, filtros arbitrários na arte-base ou fundo incorporado.
- No rodapé mantém-se o ficheiro branco do kit.
- A assinatura duplicada com o nome foi retirada da secção «Quem Sou» nas versões PT e EN.
- No cartão visual português, «Proximidade. Confiança. Propósito.» passa a ocupar duas linhas, no espaço à esquerda da nota sobreposta. O cartão inglês foi mantido.
- Mantém-se o comportamento de ocultar a composição gráfica em mobile, bem como a frase «Uma marca pessoal. Diferentes oportunidades.» abaixo dos botões.

## Botão «Voltar ao topo»

O website utiliza o componente global `src/components/BackToTop.astro` em todas as rotas PT e EN. A seta foi removida do rodapé.

- Depois de o visitante percorrer parte da página, surge uma seta discreta no canto inferior direito, com posição fixa e margem de segurança para ecrãs móveis.
- O clique executa `window.scrollTo({top: 0})`, com transição suave; a preferência de movimento reduzido é respeitada.
- O elemento só entra na navegação por teclado quando está visível, tem etiqueta acessível localizada e funciona tanto na homepage como nas páginas de currículo.
- Estilos: `src/styles/back-to-top.css`. Comportamento: `src/scripts/back-to-top.js`.

## Conteúdo público e próxima revisão

- **Não existem projetos publicados no portefólio.** Foram retirados da homepage os três cartões demonstrativos e o link de navegação «Projetos». O código dos cartões pode ser recuperado futuramente se houver conteúdo real autorizado.
- **Contacto ativo:** `mailto:margarida.consigo@gmail.com` na secção Contacto e no rodapé. Os cartões de parcerias remetem agora para o contacto.
- **Apresentação pública:** removidas as faixas de protótipo, mantendo notas factuais sobre o alcance do percurso documentado.
- **SEO técnico em preparação:** `robots.txt`, `sitemap.xml` com as quatro rotas e `src/pages/404.astro`. A diretiva `noindex,follow` foi **mantida** até aprovação editorial e de SEO; o sitemap por si só não torna o site indexável.
- **Acessibilidade:** ajustes de contraste e dimensão de textos pequenos e controlos de e-mail, com estilos em `src/styles/contact-accessibility.css`.
- **Pendências:** experiência profissional posterior a 2020, portefólio real, eventual PDF profissional revisto e validação em navegadores reais. Falta também criar/validar um `package-lock.json` para instalações reproduzíveis quando houver acesso às dependências npm.

## Refinamento da secção Contacto

O bloco de contacto foi simplificado, preservando a Boutique Relacional 2.3:

- Apresentação em duas colunas, sem caixa branca pesada nem fundos adicionais.
- E-mail profissional **apresentado uma única vez dentro da secção**, com uma ação principal `mailto:` para escrever e outra discreta para copiar.
- Removidos os três botões redundantes de motivos de contacto e os textos de instruções repetidos; mantém-se o endereço no rodapé, como acesso global independente.
- O comportamento de copiar continua a ser local, sem recolha ou envio de dados, com feedback acessível.
- A versão inglesa acompanha a mesma estrutura, com estilos responsivos e navegação por teclado.

## Cartão IC — revisão e consolidação

- Foram retirados **apenas os rótulos superiores «Isabel Carvalho» / «Identidade»** do cartão decorativo do hero, em português e inglês.
- O monograma dourado original, a frase inferior, a nota de conexões, as proporções dos cartões, as cores e o tratamento do mobile foram preservados.
- A estrutura gráfica comum reside em `src/components/HeroArtwork.astro`; `Hero.astro` e `HeroEn.astro` reutilizam-na, para evitar alterações desencontradas nas línguas.
- O topo do cartão mantém um pequeno espaço reservado no CSS (`src/styles/header-logo.css`) para não deslocar o monograma.
- A ilustração tem agora uma descrição acessível. O seletor de idioma é identificado como grupo e o menu mobile devolve o foco ao botão ao fechar por Escape.
- Os testes de fonte e compilação cobrem a remoção de rótulos, a imagem da marca e a composição em PT/EN.
- A auditoria `scripts/check-built-links.mjs`, executada no CI após a compilação, verifica automaticamente links internos, âncoras de destino e IDs duplicados nas páginas geradas, sem dependências nem chamadas à rede.
- Este teste revelou e levou à correção dos atalhos da página 404: «A Isabel», «Como trabalho» e «Contacto» passam a encaminhar para as secções reais da homepage, não para âncoras inexistentes.
