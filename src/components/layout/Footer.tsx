import { Link } from '@tanstack/react-router'
import { CheckCircle2, Shield, HeartHandshake } from 'lucide-react'

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#dfd6c8] bg-[#f2ede4] text-[#2c3d33]">
      {/* Criteria & Methodology Highlights */}
      <section id="criterios" className="border-b border-[#ded4c4] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#1b382b] text-amber-400 flex items-center justify-center shrink-0 shadow-sm">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-[#142d20] mb-1">
                Filtro Inegociável ≥ 4,5★
              </h3>
              <p className="text-xs sm:text-sm text-[#4e6255] leading-relaxed">
                Nenhum produto entra no Crivo sem classificação mínima de 4,5 estrelas calculada por compradores reais.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#1b382b] text-amber-400 flex items-center justify-center shrink-0 shadow-sm">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-[#142d20] mb-1">
                Amostra Mínima: 50+ Opiniões
              </h3>
              <p className="text-xs sm:text-sm text-[#4e6255] leading-relaxed">
                Notas perfeitas com 2 ou 3 votos são descartadas. Exigimos volume estatístico significativo para provar durabilidade e satisfação.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#1b382b] text-amber-400 flex items-center justify-center shrink-0 shadow-sm">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-[#142d20] mb-1">
                Ligações Diretas e Seguras
              </h3>
              <p className="text-xs sm:text-sm text-[#4e6255] leading-relaxed">
                Redirecionamento direto para lojas oficiais de renome (Worten em Portugal e Magazine Luiza no Brasil), sem intermediários.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer Links & Disclosure */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8 pb-8 border-b border-[#dfd6c8]">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-xl bg-[#1b382b] flex items-center justify-center text-amber-400 text-base font-serif font-bold">
                C
              </div>
              <span className="font-serif text-xl font-bold text-[#142d20]">Crivo 4,5</span>
            </div>
            <p className="text-xs sm:text-sm text-[#4e6255] leading-relaxed mb-4">
              A montra de compras que poupa o seu tempo e dinheiro: testamos e peneiramos os catálogos da Worten (PT) e Magazine Luiza (BR) para recomendar apenas o que é comprovadamente excelente.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs sm:text-sm">
            <div>
              <h4 className="font-bold text-[#142d20] mb-2 uppercase tracking-wider text-[11px]">
                Navegação
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="text-[#4e6255] hover:text-[#1b382b] hover:underline">
                    Início / Catálogo
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="text-[#4e6255] hover:text-[#1b382b] hover:underline">
                    Painel de Auditoria
                  </Link>
                </li>
                <li>
                  <a href="#criterios" className="text-[#4e6255] hover:text-[#1b382b] hover:underline">
                    Critérios 4,5★
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-[#142d20] mb-2 uppercase tracking-wider text-[11px]">
                Lojas Oficiais
              </h4>
              <ul className="space-y-2 text-[#4e6255]">
                <li>Worten (Portugal)</li>
                <li>Magazine Luiza (Brasil)</li>
                <li>Sem venda de dados</li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-bold text-[#142d20] mb-2 uppercase tracking-wider text-[11px]">
                Transparência
              </h4>
              <p className="text-xs text-[#596e61] leading-relaxed mb-2">
                Site estático independente, sem registo de utilizadores nem cookies de rastreio de terceiros.
              </p>
              <p className="text-xs text-[#596e61] leading-relaxed">
                <a
                  href="https://temu.to/k/ew4dvvrvqql"
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="text-[#4e6255] hover:text-[#1b382b] hover:underline transition-colors"
                >
                  Temu (ligação de afiliado): pack de cupões para novos utilizadores da app — código rff906794
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Mandatory Affiliate & Price Disclaimer Banner */}
        <div className="pt-8">
          <div className="p-4 rounded-xl bg-[#e5dfd3]/80 border border-[#d6ccbd] text-xs text-[#3a4d41] leading-relaxed">
            <p className="font-medium text-[#1c3829]">
              Algumas ligações são de afiliado e podem gerar comissão, sem custo extra para si. Preços/disponibilidade confirmados na loja. Afiliados Worten/Magalu pendentes de ativação; ligações diretas atuais.
            </p>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6a7d71]">
            <p>
              © {new Date().getFullYear()} Crivo 4,5 (projeto: crivo45). Todos os direitos reservados.
            </p>
            <p>
              Desenvolvido com foco em acessibilidade, velocidade estática e privacidade.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
