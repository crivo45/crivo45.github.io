# Crivo 4,5 (projeto: crivo45)

**Crivo 4,5** é uma loja estática e curada de recomendações de compras para Portugal (Worten) e Brasil (Magazine Luiza). O projeto segue um filtro inegociável de qualidade: apenas produtos avaliados com **nota mínima de 4,5 estrelas** e pelo menos **50 avaliações reais** de compradores verificados são admitidos.

Não há backend pago, nem inventário falso, nem recolha de dados pessoais. As hiperligações conduzem diretamente às páginas oficiais de cada loja com atributos `target="_blank"` e `rel="sponsored nofollow noopener"`.

---

## Principais Tecnologias

- **Framework:** [TanStack Start](https://tanstack.com/start) (React 19 + TypeScript)
- **Roteamento:** `@tanstack/react-router` (File-based routing)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com) com tema personalizado em verde-escuro e creme
- **Tipografia:** Google Fonts (*Fraunces* para títulos e *Plus Jakarta Sans* para interface/corpo)
- **Componentes UI:** [Radix UI](https://www.radix-ui.com/) + Lucide React + Sonner
- **SEO & Structured Data:** Open Graph, meta tags em PT, Canonical, `robots.txt`, `sitemap.xml` e esquemas JSON-LD (`ItemList` e `Product` com `AggregateRating`)
- **Automação:** Google Apps Script integrado para validação de dados em Google Sheets

---

## Funcionalidades

1. **Catálogo Interativo:**
   - Pesquisa em tempo real por nome, descrição, categoria e loja
   - Filtro por país: Todos (12), Portugal / Worten (6), Brasil / Magalu (6)
   - Filtro por categoria (Áudio, Cozinha, Casa, Beleza, Desporto)
   - Filtro por nota mínima (≥ 4,5★, ≥ 4,6★, ≥ 4,7★, ≥ 4,8★)
   - Ordenação dinâmica por classificação, número de avaliações e preço
   - Contadores de resultados e estado vazio com botão de reposição

2. **Cartões e Ficha de Produto:**
   - Foto real fornecida pelo CDN da loja parceira
   - Badge destacado sobre a foto: `★ X,X · N avaliações`
   - Preço, descrição curada (máximo 15 palavras) e país de origem
   - Botão direto «Ver na loja» com links específicos e atributos de patrocínio
   - Páginas individuais de produto em `/produto/:slug` com sugestões de artigos relacionados

3. **Painel de Auditoria (`/dashboard`):**
   - Tabela comparativa dos 12 produtos certificados
   - Ferramenta no browser para testar carregamento de fotos e integridade de hiperligações
   - Bloco copiável de código **Google Apps Script** para sincronizar com Google Sheets com as 9 colunas requeridas `(nome, país, categoria, classificação, avaliações, preço, foto, link, ativo)` e validação automática `>= 4,5` e `>= 50`.

4. **Transparência e Conformidade:**
   - Rodapé informativo com declaração de transparência de afiliação e confirmação de preços na loja de origem.

---

## Como Executar Localmente

### Pré-requisitos
- Node.js v22+
- `pnpm` (recomendado) ou `npm`

### Passos

1. Instalar dependências:
   ```bash
   pnpm install
   ```

2. Iniciar servidor de desenvolvimento:
   ```bash
   pnpm dev
   ```
   A aplicação estará disponível em `http://localhost:3000`.

3. Executar com emulação Netlify CLI:
   ```bash
   /opt/buildhome/node-deps/node_modules/.bin/netlify dev --port 8889
   ```
