import { createFileRoute, notFound, Link } from '@tanstack/react-router'
import {
  getProductBySlug,
  getRelatedProducts,
  type Product,
} from '@/data/products'
import { ProductRatingBadge } from '@/components/product/ProductRatingBadge'
import { ProductCard } from '@/components/product/ProductCard'
import {
  ExternalLink,
  ArrowLeft,
  ShieldCheck,
  CheckCircle,
  Store,
  Tag,
  Star,
  Sparkles,
} from 'lucide-react'

export const Route = createFileRoute('/produto/$slug')({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug)
    if (!product) {
      throw notFound()
    }
    return { product }
  },
  head: ({ loaderData }) => {
    const product = loaderData?.product
    if (!product) {
      return {
        meta: [{ title: 'Produto não encontrado · Crivo 4,5' }],
      }
    }

    const title = `${product.nome} · Crivo 4,5`
    const description = `${product.descricao} Classificação comprovada de ${product.classificacaoFormatada}★ com ${product.avaliacoes} avaliações reais na ${product.loja}.`
    const canonical = `https://crivo45.netlify.app/produto/${product.slug}`

    return {
      meta: [
        {
          title,
        },
        {
          name: 'description',
          content: description,
        },
        {
          property: 'og:title',
          content: title,
        },
        {
          property: 'og:description',
          content: description,
        },
        {
          property: 'og:type',
          content: 'product',
        },
        {
          property: 'og:url',
          content: canonical,
        },
        {
          property: 'og:image',
          content: product.foto,
        },
        {
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          name: 'twitter:title',
          content: title,
        },
        {
          name: 'twitter:description',
          content: description,
        },
        {
          name: 'twitter:image',
          content: product.foto,
        },
      ],
      links: [
        {
          rel: 'canonical',
          href: canonical,
        },
      ],
    }
  },
  component: ProductDetailPage,
})

function ProductDetailPage() {
  const { product } = Route.useLoaderData()
  const relatedProducts = getRelatedProducts(product, 4)
  const isPT = product.pais === 'PT'

  // JSON-LD Product Schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.nome,
    image: [product.foto],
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
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Inject JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground mb-8">
        <Link to="/" className="hover:text-primary transition-colors">
          Início
        </Link>
        <span>/</span>
        <span className="text-[#3a4f42]">{product.categoria}</span>
        <span>/</span>
        <span className="text-foreground font-semibold truncate max-w-xs sm:max-w-md">
          {product.nome}
        </span>
      </nav>

      {/* Product Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
        {/* Left Column: Large Image with Highlight Badge */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="relative w-full aspect-square bg-[#f2ede4]/80 rounded-3xl border border-border p-8 flex items-center justify-center overflow-hidden shadow-sm">
            {/* Top Right Country tag */}
            <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1b382b] text-white text-xs font-semibold shadow-md">
              <span>{isPT ? '🇵🇹' : '🇧🇷'}</span>
              <span>{isPT ? 'Portugal (Worten)' : 'Brasil (Magalu)'}</span>
            </div>

            {/* Large Product Image */}
            <img
              src={product.foto}
              alt={product.nome}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain mix-blend-multiply hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Badge directly beside/under the large photo */}
          <div className="mt-4 flex items-center justify-between p-4 bg-card rounded-2xl border border-border shadow-xs">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-semibold text-muted-foreground">Classificação Oficial</span>
            </div>
            <ProductRatingBadge
              rating={product.classificacaoFormatada}
              reviews={product.avaliacoes}
              size="lg"
            />
          </div>
        </div>

        {/* Right Column: Product Specs, Review Analysis & Call-to-Action */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            {/* Badges row */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#e8f2ec] text-[#1c432d] text-xs font-bold">
                <Tag className="w-3.5 h-3.5" />
                <span>{product.categoria}</span>
              </span>

              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#ede7dc] text-[#3c4e42] text-xs font-bold">
                <Store className="w-3.5 h-3.5" />
                <span>Loja: {product.loja}</span>
              </span>

              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-amber-100/80 text-amber-900 text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>Nota {product.classificacaoFormatada} / 5.0</span>
              </span>
            </div>

            {/* Title */}
            <h1 className="font-serif text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight leading-tight mb-4">
              {product.nome}
            </h1>

            {/* Price section */}
            <div className="p-5 rounded-2xl bg-[#ede7dc]/60 border border-[#ded5c6] mb-6 flex items-baseline justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-0.5">
                  Preço na loja de origem
                </span>
                <span className="text-3xl sm:text-4xl font-black text-[#153b27] tracking-tight">
                  {product.preco}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs font-medium text-emerald-800 bg-emerald-100/80 px-2.5 py-1 rounded-full inline-block">
                  ✓ Verificado
                </span>
              </div>
            </div>

            {/* Official Description */}
            <div className="mb-8">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                Resumo de Recomendação (Crivo 4,5)
              </h2>
              <p className="text-base sm:text-lg text-foreground/90 leading-relaxed font-normal bg-card p-5 rounded-2xl border border-border">
                {product.descricao}
              </p>
            </div>

            {/* Trust Checklist */}
            <div className="space-y-2.5 mb-8">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#2f4236]">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Aprovado no Crivo com <strong>{product.classificacaoFormatada} estrelas</strong> (mínimo de 4,5★ exigido).
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#2f4236]">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Base sólida comprovada com <strong>{product.avaliacoes.toLocaleString('pt-PT')} opiniões</strong> de clientes reais.
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#2f4236]">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Ligação direta e segura para a loja parceira oficial <strong>{product.loja}</strong> ({isPT ? 'Portugal' : 'Brasil'}).
                </span>
              </div>
            </div>
          </div>

          {/* Action Button: Ver na Loja */}
          <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href={product.link}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="flex-grow inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#1b382b] hover:bg-[#254f3c] active:bg-[#132c21] text-white text-base font-bold shadow-md hover:shadow-lg transition-all"
            >
              <span>Ver na loja ({product.loja})</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-card hover:bg-[#ede7dc] text-foreground text-sm font-semibold border border-border transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar ao Catálogo</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-12 border-t border-border" aria-label="Produtos recomendados relacionados">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-muted-foreground block mb-1">
                Sugestões alternativas
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
                Produtos Relacionados no Crivo
              </h2>
            </div>
            <Link
              to="/"
              className="text-xs sm:text-sm font-semibold text-[#1b382b] hover:underline"
            >
              Ver todos os 12 →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relProduct) => (
              <ProductCard key={relProduct.id} product={relProduct} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
