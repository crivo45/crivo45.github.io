# AGENTS.md · Arquitetura e Convenções do Projeto Crivo 4,5

Este documento serve de guia para agentes de IA e programadores que continuem o desenvolvimento do projeto **Crivo 4,5** (`crivo45`).

---

## 1. Visão Geral e Propósito

O **Crivo 4,5** é um catálogo estático curado de recomendações de compras em Portugal (Worten) e no Brasil (Magazine Luiza). Não possui base de dados relacional paga nem gestão de utilizadores; todo o catálogo base reside em código tipado em `src/data/products.ts`.

### Regras de Negócio e Restrições Rígidas
- **Critério Inegociável:** Todo e qualquer produto listado deve possuir `classificacao >= 4.5` e `avaliacoes >= 50`.
- **Afiliação e Links Externos:** Os botões de redirecionamento para loja devem incluir impreterivelmente `target="_blank" rel="sponsored nofollow noopener"`.
- **Sem Falso Stock:** Não exibir contadores de escassez («apenas 2 em stock»), prazos falsos ou checkout interno.

---

## 2. Estrutura de Diretórios

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx           # Barra superior com garantia Crivo e navegação
│   │   └── Footer.tsx           # Rodapé com disclaimer de afiliação e links
│   ├── product/
│   │   ├── ProductCard.tsx       # Cartão de produto com foto, badge, preço e botão
│   │   └── ProductRatingBadge.tsx# Badge '★ X,X · N avaliações'
│   └── ui/                       # Componentes base Radix UI / Tailwind
├── data/
│   └── products.ts              # Catálogo dos 12 produtos oficiais e helpers (getRelatedProducts, getProductBySlug)
├── routes/
│   ├── __root.tsx               # Shell da aplicação, Open Graph, meta canonical e fonts
│   ├── index.tsx                # Página inicial (catálogo, filtros, pesquisa, JSON-LD ItemList)
│   ├── produto.$slug.tsx        # Detalhe do produto (/produto/:slug com JSON-LD Product)
│   └── dashboard.tsx            # Painel local (/dashboard) com tabela, testes e Apps Script
└── styles.css                   # Definição do tema verde-escuro e creme em Tailwind v4
public/
├── robots.txt                   # Diretivas de indexação e sitemap
├── sitemap.xml                  # Mapa XML com URLs canónicos
└── favicon.svg                  # Ícone vetorial do Crivo 4,5
```

---

## 3. Convenções de Código e Padrões

1. **Roteamento TanStack Router:**
   - As rotas são baseadas em ficheiros em `src/routes/`.
   - Parâmetros dinâmicos usam a convenção `$param` (ex: `produto.$slug.tsx`).
   - A árvore de rotas é gerada pelo Vite plugin durante a compilação.

2. **Paleta de Cores:**
   - Fundo: Creme acolhedor (`#faf7f2`, `--background: oklch(0.985 0.012 88)`).
   - Primário: Verde floresta profundo (`#1b382b`, `--primary: oklch(0.30 0.075 145)`).
   - Realces de classificação: Âmbar/Dourado (`#d9822b`).
   - Cartões: Borda suave, cantos generosamente arredondados (`rounded-2xl`).

3. **Carregamento de Imagens de Terceiros:**
   - Imagens dos CDNs da Worten e da Magalu utilizam `referrerPolicy="no-referrer"` para evitar bloqueios de hotlinking por cabeçalhos Referer de domínios externos.

4. **Structured Data (JSON-LD):**
   - Página inicial injeta `ItemList` com todos os produtos e seus respetivos `AggregateRating`.
   - Página `/produto/$slug` injeta `Product` com `AggregateRating` e `Offer`.

5. **Google Apps Script no Dashboard:**
   - O código em `src/routes/dashboard.tsx` contém uma macro completa e pronta a executar para criar e validar as 9 colunas requeridas:
     `(nome, país, categoria, classificação, avaliações, preço, foto, link, ativo)`.
