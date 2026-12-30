interface ProductRatingBadgeProps {
  rating: string // e.g. '4,6'
  reviews: number // e.g. 211
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function ProductRatingBadge({
  rating,
  reviews,
  size = 'md',
  className = '',
}: ProductRatingBadgeProps) {
  const sizeClasses = {
    sm: 'text-xs px-2.5 py-1 gap-1.5',
    md: 'text-xs sm:text-sm px-3 py-1.5 gap-2 font-semibold',
    lg: 'text-sm sm:text-base px-4 py-2 gap-2.5 font-bold',
  }

  const starSizes = {
    sm: 'text-amber-500 text-xs',
    md: 'text-amber-500 text-sm',
    lg: 'text-amber-500 text-base',
  }

  return (
    <div
      className={`inline-flex items-center rounded-full bg-[#1b382b]/90 backdrop-blur-md text-[#fbf7f0] border border-[#d4c7b2]/30 shadow-md ${sizeClasses[size]} ${className}`}
      aria-label={`Classificação ${rating} estrelas com ${reviews} avaliações`}
    >
      <span className={starSizes[size]} aria-hidden="true">
        ★
      </span>
      <span className="tracking-wide">
        {rating}
      </span>
      <span className="text-[#e2dacb]/60 text-[0.85em]">·</span>
      <span className="text-[#f1ece2] font-normal text-[0.9em]">
        {reviews.toLocaleString('pt-PT')} avaliações
      </span>
    </div>
  )
}
