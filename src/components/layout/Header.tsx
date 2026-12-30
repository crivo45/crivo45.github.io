import { Link } from '@tanstack/react-router'
import { ShieldCheck, Award, SlidersHorizontal, LayoutDashboard, ExternalLink } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#faf7f2]/90 backdrop-blur-md border-b border-[#e2dad0]/80">
      {/* Top Banner with Strict Criteria Guarantee */}
      <div className="bg-[#1b382b] text-[#fbf7f0] text-xs py-1.5 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
        <span>
          <strong>Garantia Crivo 4,5:</strong> Apenas produtos verificados com nota <strong>≥ 4,5</strong> e pelo menos <strong>50 avaliações reais</strong>.
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group focus:outline-none">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#1b382b] flex items-center justify-center text-amber-400 shadow-md group-hover:scale-105 transition-transform">
            <span className="font-serif text-xl sm:text-2xl font-bold leading-none">C</span>
          </div>
          <div>
            <span className="font-serif text-xl sm:text-2xl font-extrabold tracking-tight text-[#142d20] block leading-none">
              Crivo 4,5
            </span>
            <span className="text-[11px] sm:text-xs text-[#52665a] font-medium tracking-wider uppercase mt-0.5 block">
              Curadoria PT &amp; BR
            </span>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-1.5 sm:gap-3 text-xs sm:text-sm font-semibold">
          <Link
            to="/"
            className="px-3 py-2 rounded-xl text-[#234232] hover:bg-[#eae3d5] transition-colors flex items-center gap-1.5"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#1b382b]" />
            <span className="hidden sm:inline">Catálogo</span>
          </Link>

          <Link
            to="/dashboard"
            className="px-3.5 py-2 rounded-xl bg-[#e5dfd3] hover:bg-[#dbd3c4] text-[#1a3828] font-bold transition-colors flex items-center gap-1.5 border border-[#d6ccbd]"
          >
            <LayoutDashboard className="w-4 h-4 text-[#1b382b]" />
            <span>Painel</span>
          </Link>

          <a
            href="#criterios"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[#4a5f52] hover:text-[#142d20] hover:bg-[#eae3d5] transition-colors"
          >
            <Award className="w-4 h-4" />
            <span>O Critério 4,5★</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
