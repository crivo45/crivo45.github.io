import { createFileRoute } from '@tanstack/react-router'
import { useState, useMemo } from 'react'
import { Search, RotateCcw, Sparkles, Filter, SlidersHorizontal, ArrowUpDown, Star } from 'lucide-react'
import { PRODUCTS, type Product } from '@/data/products'
import { ProductCard } from '@/components/product/ProductCard'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      {
        title: 'Crivo 4,5 · Recomendações PT & BR com Classificação ≥ 4,5★',
      },
      {
        name: 'description',
        content:
          'Loja curada de recomendações de compras em Portugal e no Brasil. Filtro rigoroso: apenas produtos com classificação mínima de 4,5 e mais de 50 avaliações reais comprovadas.',
      },
    ],
  }),
  component: HomePage,
})

type CountryFilter = 'ALL' | 'PT' | 'BR'
type SortOption = 'rating_desc' | 'reviews_desc' | 'price_asc' | 'price_desc' | 'name_asc'

function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCountry, setSelectedCountry] = useState<CountryFilter>('ALL')
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL')
  const [minRating, setMinRating] = useState<number>(4.5)
  const [sortBy, setSortBy] = useState<SortOption>('rating_desc')

  // Categories list derived from products
  const categories = useMemo(() => {
    const set = new Set<string>()
    PRODUCTS.forEach((p) => set.add(p.categoria))
    return Array.from(set).sort()
  }, [])

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Text search
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim()
        const matchesName = product.nome.toLowerCase().includes(query)
        const matchesDesc = product.descricao.toLowerCase().includes(query)
        const matchesCat = product.categoria.toLowerCase().includes(query)
        const matchesLoja = product.loja.toLowerCase().includes(query)
        if (!matchesName && !matchesDesc && !matchesCat && !matchesLoja) {
          return false
        }
      }

      // Country filter
      if (selectedCountry !== 'ALL' && product.pais !== selectedCountry) {
        return false
      }

      // Category filter
      if (selectedCategory !== 'ALL' && product.categoria !== selectedCategory) {
        return false
      }

      // Minimum rating filter
      if (product.classificacao < minRating) {
        return false
      }

      return true
    }).sort((a, b) => {
      switch (sortBy) {
        case 'rating_desc':
          return b.classificacao - a.classificacao || b.avaliacoes - a.avaliacoes
        case 'reviews_desc':
          return b.avaliacoes - a.avaliacoes
        case 'price_asc':
          return a.precoNum - b.precoNum
        case 'price_desc':
          return b.precoNum - a.precoNum
        case 'name_asc':
          return a.nome.localeCompare(b.nome, 'pt')
        default:
          return 0
      }
    })
  }, [searchQuery, selectedCountry, selectedCategory, minRating, sortBy])

  const hasActiveFilters =
    searchQuery !== '' || selectedCountry !== 'ALL' || selectedCategory !== 'ALL' || minRating > 4.5

  const resetFilters = () => {
    setSearchQuery('')
    setSelectedCountry('ALL')
    setSelectedCategory('ALL')
    setMinRating(4.5)
    setSortBy('rating_desc')
  }

  // JSON-LD ItemList schema
  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Crivo 4,5 · Catálogo Selecionado de Produtos Recomendados',
    description:
      'Catálogo rigoroso de recomendações PT/BR onde todos os artigos possuem nota ≥ 4,5 estrelas e mais de 50 avaliações verificadas.',
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: product.nome,
        image: product.foto,
        description: product.descricao,
        category: product.categoria,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: product.classificacao.toString(),
          reviewCount: product.avaliacoes.toString(),
          bestRating: '5',
          worstRating: '1',
        },
        offers: {
          '@type': 'Offer',
          price: product.precoNum.toString(),
          priceCurrency: product.moeda,
          availability: 'https://schema.org/InStock',
          url: product.link,
          seller: {
            '@type': 'Organization',
            name: product.loja,
          },
        },
      },
    })),
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Inject JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />

      {/* Hero Section */}
      <section className="relative rounded-3xl bg-gradient-to-b from-[#1b382b] to-[#142d20] text-[#fcf9f2] p-6 sm:p-12 lg:p-16 mb-12 shadow-xl overflow-hidden border border-[#2b4c3c]">
        {/* Decorative ambient background accents */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#2f5c45]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#a68a53]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2a4d3c]/80 border border-[#48725c]/50 text-amber-300 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Filtro Estatístico de Confiança</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-[#fbf7ee]">
            O Crivo dos <span className="text-amber-400">4,5★</span>: compras sem desilusões.
          </h1>

          <p className="text-base sm:text-lg text-[#d2ded6] leading-relaxed mb-8 max-w-2xl font-normal">
            Peneiramos os catálogos da Worten (Portugal) e Magazine Luiza (Brasil). Apenas mantemos os produtos que superam a fasquia de <strong>4,5 estrelas</strong> com um mínimo de <strong>50 opiniões reais</strong>.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#2e5241]">
            <div>
              <span className="block font-serif text-2xl sm:text-3xl font-bold text-amber-400">12</span>
              <span className="text-xs text-[#b8cabe]">Artigos Aprovados</span>
            </div>
            <div>
              <span className="block font-serif text-2xl sm:text-3xl font-bold text-white">4,50★</span>
              <span className="text-xs text-[#b8cabe]">Fasquia Mínima</span>
            </div>
            <div>
              <span className="block font-serif text-2xl sm:text-3xl font-bold text-white">29.190+</span>
              <span className="text-xs text-[#b8cabe]">Opiniões Somadas</span>
            </div>
            <div>
              <span className="block font-serif text-2xl sm:text-3xl font-bold text-white">0%</span>
              <span className="text-xs text-[#b8cabe]">Falso Stock ou Truques</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter and Control Toolbar */}
      <section id="catalogo" className="mb-8" aria-label="Filtros e pesquisa de produtos">
        <div className="bg-card rounded-2xl border border-border p-4 sm:p-6 shadow-sm">
          {/* Search bar & Country Toggle */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-6">
            {/* Search Input */}
            <div className="relative flex-grow max-w-2xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pesquisar por nome, categoria ou loja..."
                className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-[#f5f1e9]/70 border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:bg-card transition-all"
                aria-label="Pesquisar produtos"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground px-1.5 py-0.5"
                  aria-label="Limpar texto de pesquisa"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Country Segmented Filter */}
            <div className="flex items-center gap-1.5 bg-[#ede7dc]/70 p-1.5 rounded-xl self-start lg:self-auto border border-border/60">
              <span className="text-xs font-semibold text-muted-foreground px-2 hidden sm:inline">
                País:
              </span>
              <button
                type="button"
                onClick={() => setSelectedCountry('ALL')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedCountry === 'ALL'
                    ? 'bg-[#1b382b] text-white shadow-sm'
                    : 'text-[#364b3f] hover:bg-[#ded5c6]'
                }`}
              >
                Todos (12)
              </button>
              <button
                type="button"
                onClick={() => setSelectedCountry('PT')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                  selectedCountry === 'PT'
                    ? 'bg-[#1b382b] text-white shadow-sm'
                    : 'text-[#364b3f] hover:bg-[#ded5c6]'
                }`}
              >
                <span>🇵🇹</span>
                <span>Portugal (6)</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedCountry('BR')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                  selectedCountry === 'BR'
                    ? 'bg-[#1b382b] text-white shadow-sm'
                    : 'text-[#364b3f] hover:bg-[#ded5c6]'
                }`}
              >
                <span>🇧🇷</span>
                <span>Brasil (6)</span>
              </button>
            </div>
          </div>

          {/* Secondary Row: Category, Min Rating & Sorting */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-border/60">
            {/* Category Dropdown */}
            <div>
              <label htmlFor="filter-cat" className="block text-xs font-semibold text-muted-foreground mb-1.5">
                Categoria
              </label>
              <select
                id="filter-cat"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#f5f1e9]/70 border border-border text-xs sm:text-sm font-medium focus:ring-2 focus:ring-primary focus:outline-none"
              >
                <option value="ALL">Todas as categorias ({PRODUCTS.length})</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat} ({PRODUCTS.filter((p) => p.categoria === cat).length})
                  </option>
                ))}
              </select>
            </div>

            {/* Minimum Rating */}
            <div>
              <label htmlFor="filter-rating" className="block text-xs font-semibold text-muted-foreground mb-1.5">
                Classificação Mínima
              </label>
              <select
                id="filter-rating"
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-[#f5f1e9]/70 border border-border text-xs sm:text-sm font-medium focus:ring-2 focus:ring-primary focus:outline-none"
              >
                <option value={4.5}>Todas as notas (≥ 4,5★)</option>
                <option value={4.6}>≥ 4,6★ estrelas</option>
                <option value={4.7}>≥ 4,7★ estrelas</option>
                <option value={4.8}>≥ 4,8★ estrelas</option>
              </select>
            </div>

            {/* Sort Order */}
            <div>
              <label htmlFor="filter-sort" className="block text-xs font-semibold text-muted-foreground mb-1.5">
                Ordenar por
              </label>
              <select
                id="filter-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full px-3 py-2 rounded-xl bg-[#f5f1e9]/70 border border-border text-xs sm:text-sm font-medium focus:ring-2 focus:ring-primary focus:outline-none"
              >
                <option value="rating_desc">Maior classificação (★)</option>
                <option value="reviews_desc">Mais avaliados (Nº votos)</option>
                <option value="price_asc">Menor preço</option>
                <option value="price_desc">Maior preço</option>
                <option value="name_asc">Nome (A - Z)</option>
              </select>
            </div>

            {/* Reset Filters Action */}
            <div className="flex items-end">
              <button
                type="button"
                onClick={resetFilters}
                disabled={!hasActiveFilters}
                className={`w-full px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 border transition-colors ${
                  hasActiveFilters
                    ? 'bg-[#e7dfd1] hover:bg-[#d8ccbc] text-[#1b382b] border-[#cbbea8]'
                    : 'bg-transparent text-muted-foreground border-border/40 opacity-40 cursor-not-allowed'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Repor filtros</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Counter & Active Criteria Banner */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-muted-foreground px-1">
          <p>
            A mostrar <strong className="text-foreground">{filteredProducts.length}</strong> de{' '}
            <strong className="text-foreground">{PRODUCTS.length}</strong> produtos rigorosamente certificados.
          </p>

          <div className="flex items-center gap-2 text-[11px] sm:text-xs">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-600" />
            <span>Todos os itens têm nota ≥ 4,5 e ≥ 50 avaliações</span>
          </div>
        </div>
      </section>

      {/* Product Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <section
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          aria-label="Lista de produtos recomendados"
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      ) : (
        /* Empty State */
        <section className="p-12 text-center bg-card rounded-3xl border border-dashed border-border my-8 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-[#ede7dc] flex items-center justify-center mx-auto mb-4 text-[#1b382b]">
            <Filter className="w-8 h-8 opacity-60" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
            Nenhum produto encontrado
          </h2>
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
            Não encontramos recomendações que coincidam com os termos ou filtros selecionados. Como o Crivo 4,5 é rigorosamente restrito a artigos excelentes, a seleção é focada.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1b382b] hover:bg-[#254f3c] text-white text-sm font-semibold shadow-sm transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Limpar todos os filtros</span>
          </button>
        </section>
      )}
    </main>
  )
}
