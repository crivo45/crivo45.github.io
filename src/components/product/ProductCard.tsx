import { Link } from '@tanstack/react-router'
import { ExternalLink, ArrowRight } from 'lucide-react'
import type { Product } from '@/data/products'
import { ProductRatingBadge } from './ProductRatingBadge'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const isPT = product.pais === 'PT'

  return (
    <article className="group flex flex-col justify-between bg-card text-card-foreground rounded-2xl border border-border/80 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div>
        {/* Top Image Container with Badges */}
        <div className="relative w-full aspect-square bg-[#f2ede4]/70 p-4 sm:p-6 flex items-center justify-center overflow-hidden border-b border-border/40">
          {/* Rating Badge directly on/over photo */}
          <div className="absolute top-3.5 left-3.5 z-10">
            <ProductRatingBadge
              rating={product.classificacaoFormatada}
              reviews={product.avaliacoes}
              size="sm"
            />
          </div>

          {/* Country Flag / Tag */}
          <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1b382b]/85 backdrop-blur-md text-white text-xs font-semibold tracking-wider shadow-sm">
            <span>{isPT ? '🇵🇹' : '🇧🇷'}</span>
            <span>{product.pais}</span>
          </div>

          {/* Product Image */}
          <Link
            to="/produto/$slug"
            params={{ slug: product.slug }}
            className="w-full h-full flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-primary rounded-xl"
            aria-label={`Ver detalhes de ${product.nome}`}
          >
            <img
              src={product.foto}
              alt={product.nome}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-out"
            />
          </Link>
        </div>

        {/* Content Section */}
        <div className="p-5 sm:p-6 flex flex-col flex-grow">
          {/* Metadata badges: Category and Store */}
          <div className="flex items-center justify-between text-xs text-muted-foreground font-medium mb-2.5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#e9f1eb] text-[#1c432d] font-semibold">
              {product.categoria}
            </span>
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              Loja: <strong className="text-foreground font-semibold">{product.loja}</strong>
            </span>
          </div>

          {/* Product Title */}
          <h2 className="text-base sm:text-lg font-bold text-foreground leading-snug tracking-tight mb-2 group-hover:text-primary transition-colors">
            <Link
              to="/produto/$slug"
              params={{ slug: product.slug }}
              className="hover:underline focus:outline-none focus:ring-2 focus:ring-primary rounded"
            >
              {product.nome}
            </Link>
          </h2>

          {/* Product Description (max 15 words) */}
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">
            {product.descricao}
          </p>
        </div>
      </div>

      {/* Footer Area: Price & Action Buttons */}
      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 mt-auto">
        <div className="pt-4 border-t border-border/60 flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-muted-foreground block font-medium">
              Preço verificado
            </span>
            <span className="text-lg sm:text-xl font-extrabold text-[#173a27] tracking-tight">
              {product.preco}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Direct External Store Button */}
            <a
              href={product.link}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1b382b] hover:bg-[#254f3c] active:bg-[#132c21] text-white text-xs sm:text-sm font-semibold shadow-sm hover:shadow transition-all"
              title={`Abrir página de compra na ${product.loja}`}
            >
              <span>Ver na loja</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </a>

            {/* View Details Link */}
            <Link
              to="/produto/$slug"
              params={{ slug: product.slug }}
              className="p-2 rounded-xl bg-[#ede7dc]/60 hover:bg-[#e2d8c7] text-[#1c432d] transition-colors"
              title="Ver ficha completa"
              aria-label={`Detalhes de ${product.nome}`}
            >
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
