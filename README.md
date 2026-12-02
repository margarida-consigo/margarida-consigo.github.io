# Margarida Carvalho — Website profissional Astro

Website estático e bilingue em GitHub Pages para **Margarida Carvalho — Soluções & Relações Comerciais**.

## Identidade visual

Referência: `Manual_Identidade_Visual_Margarida_Carvalho(1).pdf`, entregue em dezembro de 2026.

- Nome público: **Margarida Carvalho**.
- Monograma: **MC**, com estrela e traços em bordô e dourado.
- Cores: bordô `#5A1F2B`, dourado `#D4A353`, cacau `#8B5E3C`, areia `#D9C7B2`, creme `#F8F3EC`.
- Em cabeçalho e rodapé bordô, a assinatura é apresentada a branco para manter o contraste conforme o manual.
- Em mobile, a assinatura completa dá lugar ao monograma MC sem subtítulo.
- No hero permanece a composição decorativa e o monograma MC em bordô/dourado.
- A geometria atual dos dois SVG foi **vetorizada a partir das imagens transparentes do PDF fornecido**. Não corresponde necessariamente ao ficheiro vetorial-mestre original; assim que o SVG original do kit estiver disponível, deve substituir-se esta derivação para fidelidade absoluta.
- Não são utilizadas fotografias de simulação IA nem marcas de terceiros.

## Rotas

| Idioma | Início | Percurso |
| --- | --- | --- |
| Português (principal) | `/` | `/curriculo/` |
| English | `/en/` | `/en/resume/` |

Cada página tem `lang`, URLs canónicos e `hreflang` recíprocos. O website permanece com `noindex,follow` até à aprovação editorial para indexação.

## Contacto

O endereço público autorizado é **margarida.consigo@gmail.com**. Os botões utilizam `mailto:` e a cópia do endereço ocorre apenas no navegador. Não existe envio para servidores nem registo de mensagens.

## Currículo e portefólio

O novo manual confirma a identidade **Margarida Carvalho**, mas não comprova que as experiências anteriormente introduzidas sob a identidade **Isabel Carvalho** pertençam à Margarida. Por isso:

- As experiências e formações da identidade anterior foram retiradas **das páginas públicas** e dos módulos de dados desta versão.
- As páginas de percurso continuam acessíveis, indicando que o conteúdo curricular detalhado aguarda confirmação.
- Os ficheiros anteriores permanecem recuperáveis no histórico Git, mas **não são publicados no build atual**.
- Não foram inventadas experiências, resultados, testemunhos nem projetos de portefólio.
- A secção de portefólio continua oculta até haver trabalhos aprovados.

## Desenvolvimento

Requer Node.js compatível com Astro 7 (o workflow utiliza Node 24).

```bash
npm install
npm run check:source
npm run build
node scripts/check-built-links.mjs
npm run dev
```

Estrutura:
- `src/components/` — secções PT/EN, marca, menu e botão flutuante.
- `src/layouts/BaseLayout.astro` — metadados, fontes e favicon MC.
- `src/styles/` — sistema visual preservado e adaptação de logótipo.
- `public/assets/margarida-horizontal.svg` — assinatura horizontal derivada do manual.
- `public/assets/margarida-monograma.svg` — monograma MC derivado do manual.
- `scripts/check-source.mjs` — valida identidade, conteúdo e integridade.
- `scripts/check-built-links.mjs` — valida ligações internas, âncoras e IDs únicos.
- `.github/workflows/astro.yml` — compilação e publicação no GitHub Pages.

## Estado de publicação

As alterações devem passar CI numa Pull Request antes da integração em `main`. A publicação pública é feita por GitHub Actions, conforme a configuração da conta.

Pendentes: verificação visual em dispositivos reais, disponibilização dos SVG-mestre da nova identidade (se possível), confirmação do currículo da Margarida e decisão de ativar indexação. Não adicionar dados não verificados ao website.
