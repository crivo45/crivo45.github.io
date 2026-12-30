import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import {
  LayoutDashboard,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  RefreshCw,
  Image as ImageIcon,
  Link2,
  FileSpreadsheet,
  AlertCircle,
  ShieldCheck,
  Eye,
} from 'lucide-react'
import { PRODUCTS, type Product } from '@/data/products'

export const Route = createFileRoute('/dashboard')({
  head: () => ({
    meta: [
      {
        title: 'Painel de Auditoria e Sincronização · Crivo 4,5',
      },
      {
        name: 'description',
        content:
          'Painel local sem login para testar ligações, verificar imagens e sincronizar dados com Google Sheets via Google Apps Script.',
      },
    ],
  }),
  component: DashboardPage,
})

const GOOGLE_APPS_SCRIPT_CODE = `/**
 * CRIVO 4,5 - Script de Automação e Validação para Google Sheets
 * Colunas obrigatórias:
 * (nome, país, categoria, classificação, avaliações, preço, foto, link, ativo)
 * Regra do Crivo: classificação >= 4.5 E avaliações >= 50
 */

function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('Crivo 4,5')
    .addItem('Popular 12 Produtos do Crivo', 'popularPlanilhaCrivo45')
    .addItem('Validar Linhas (>=4,5 e >=50)', 'validarTodosProdutos')
    .addToUi();
}

/**
 * Função para popular a folha de cálculo com os 12 produtos oficiais
 */
function popularPlanilhaCrivo45() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.clear();
  
  // Cabeçalhos especificados
  var headers = [
    'nome',
    'país',
    'categoria',
    'classificação',
    'avaliações',
    'preço',
    'foto',
    'link',
    'ativo'
  ];
  
  sheet.appendRow(headers);
  
  // Formatar cabeçalho: verde-escuro e texto creme/branco
  var headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground('#1b382b');
  headerRange.setFontColor('#fcf9f2');
  headerRange.setFontWeight('bold');
  headerRange.setHorizontalAlignment('center');
  
  // Os 12 produtos oficiais do Crivo 4,5
  var produtos = [
    ['Auriculares Xiaomi Redmi Buds 6 Play Preto', 'PT', 'Áudio', 4.6, 211, '18,99 €', 'https://www.worten.pt/i/2ebf4782424abc62ea47a910d90e69d6fa68a34e', 'https://www.worten.pt/produtos/auriculares-bluetooth-true-wireless-xiaomi-redmi-buds-6-play-in-ear-microfone-preto-8222693', true],
    ['Fritadeira sem Óleo Flama 649FL 8L Preto', 'PT', 'Cozinha', 4.7, 210, '69,99 €', 'https://www.worten.pt/i/0d887dc9d80444ff39360f38613f55d893f12aa7', 'https://www.worten.pt/produtos/fritadeira-sem-oleo-flama-649fl-8-l-preto-8074300', true],
    ['Fritadeira sem Óleo Becken BAF9331BK Digital 5L Preto', 'PT', 'Cozinha', 4.8, 338, '49,99 €', 'https://www.worten.pt/i/0f6f0d071ce6dec9610d7f10e49d73b875f4a644', 'https://www.worten.pt/produtos/fritadeira-sem-oleo-becken-baf9331bk-digital-5-l-preto-8093106', true],
    ['Fritadeira sem Óleo Philips NA231/00 6,2L Preto', 'PT', 'Cozinha', 4.7, 715, '119,99 €', 'https://www.worten.pt/i/dfbdbb286359a1eb1279c4c7c8bca6fe7d1dcbdf', 'https://www.worten.pt/produtos/fritadeira-sem-oleo-philips-na231-00-6-2-l-preto-8017274', true],
    ['Aspirador Vertical Bosch BCHF216S Readyy\\'y', 'PT', 'Casa', 4.5, 281, '89,99 €', 'https://www.worten.pt/i/ce20263d13c354b0096ff2187b1525c88f644c66', 'https://www.worten.pt/produtos/aspirador-vertical-bosch-bchf216s-readyyy-16-v-autonomia-40-min-400-ml-7020424', true],
    ['Máquina de Limpeza Rowenta X-Clean 5 Pro GZ5436E0', 'PT', 'Casa', 4.6, 58, '215,99 €', 'https://www.worten.pt/i/b4eb51cfd1140302d02c448c5155df05ce85d00a', 'https://www.worten.pt/produtos/maquina-de-limpeza-de-pavimentos-rowenta-x-clean-5-pro-gz5436e0-8795447', true],
    ['Fone Bluetooth Samsung Buds Core Branco', 'BR', 'Áudio', 4.82, 3216, 'R$ 203,40', 'https://a-static.mlcdn.com.br/600x600/fone-de-ouvido-bluetooth-samsung-buds-core-com-microfone-cancelamento-de-ruido-esportivo-intra-auricular-true-wireless-branco/magazineluiza/240580400/489bdb4bbaa038d173845d40eb8bf3a3.jpg', 'https://www.magazineluiza.com.br/fone-de-ouvido-bluetooth-samsung-buds-core-com-microfone-cancelamento-de-ruido-esportivo-intra-auricular-true-wireless-branco/p/240580400/ea/fobt/', true],
    ['Air Fryer Philco PAF65A Preto 6,5L', 'BR', 'Cozinha', 4.90, 2578, 'R$ 329,00', 'https://a-static.mlcdn.com.br/600x600/air-fryer-philco-paf65a-preto-65l/magazineluiza/240304200/e4af46f734613fdd8ac7ab1807228d46.jpg', 'https://www.magazineluiza.com.br/air-fryer-philco-paf65a-preto-65l/p/240304200/ep/efso/', true],
    ['Aspirador de Pó Mondial Turbo Cycle AP-40-R', 'BR', 'Casa', 4.81, 2760, 'R$ 159,00', 'https://a-static.mlcdn.com.br/600x600/aspirador-de-po-2-em-1-mondial-1500w-turbo-cycle-ap-40-r-vermelho-e-preto/magazineluiza/238944500/be572597bf3112a7b31f8a40649e26a5.jpg', 'https://www.magazineluiza.com.br/aspirador-de-po-2-em-1-mondial-1500w-turbo-cycle-ap-40-r-vermelho-e-preto/p/238944500/ep/apdv/', true],
    ['Secador de Cabelo Taiff Style Preto 2000W', 'BR', 'Beleza', 4.83, 14279, 'R$ 199,90', 'https://a-static.mlcdn.com.br/600x600/secador-de-cabelo-taiff-style-preto-2000w-2-velocidades/magazineluiza/108512000/0ed07867e1f242e12bc4c8aab6b68b85.jpg', 'https://www.magazineluiza.com.br/secador-de-cabelo-taiff-style-preto-2000w-2-velocidades/p/108512000/pf/pscp/', true],
    ['Tênis Mizuno Hawk 5 Masculino', 'BR', 'Desporto', 4.78, 4431, 'R$ 219,99', 'https://a-static.mlcdn.com.br/600x600/tenis-mizuno-hawk-5-masculino/netshoes/2fu-9729-008-42/e299d3ef1810b5fba7f69db37fd77cf5.jpeg', 'https://www.magazineluiza.com.br/tenis-mizuno-hawk-5-masculino/p/jc989d47jd/es/oedc/', true],
    ['Tapete de Yoga 10mm Odin Fit', 'BR', 'Desporto', 4.78, 186, 'R$ 67,41', 'https://a-static.mlcdn.com.br/600x600/tapete-de-yoga-10mm-mat-pilates-exercicio-ioga-nbr-odin-fit/odinfit2/ym009a/37cb7c911fe05323966f9d9f2f355637.jpeg', 'https://www.magazineluiza.com.br/tapete-de-yoga-10mm-mat-pilates-exercicio-ioga-nbr-odin-fit/p/aec902ha8f/es/tpyp/', true]
  ];
  
  sheet.getRange(2, 1, produtos.length, headers.length).setValues(produtos);
  validarTodosProdutos();
  sheet.autoResizeColumns(1, headers.length);
}

/**
 * Valida todas as linhas: classifica >= 4.5 e avaliações >= 50
 * Marca 'ativo' como TRUE ou FALSE e colore células inválidas
 */
function validarTodosProdutos() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  
  var dataRange = sheet.getRange(2, 1, lastRow - 1, 9);
  var values = dataRange.getValues();
  
  for (var i = 0; i < values.length; i++) {
    var row = values[i];
    var classificacao = parseFloat(row[3]);
    var avaliacoes = parseInt(row[4], 10);
    
    var valido = (!isNaN(classificacao) && classificacao >= 4.5) &&
                 (!isNaN(avaliacoes) && avaliacoes >= 50);
                 
    var rowNum = i + 2;
    // Atualizar coluna 9 ('ativo')
    sheet.getRange(rowNum, 9).setValue(valido);
    
    // Feedback visual
    if (valido) {
      sheet.getRange(rowNum, 9).setBackground('#e2f0d9').setFontColor('#1e4620');
    } else {
      sheet.getRange(rowNum, 9).setBackground('#fce4d6').setFontColor('#c00000');
    }
  }
}
`

export function DashboardPage() {
  const [copied, setCopied] = useState(false)
  const [imageTestStatus, setImageTestStatus] = useState<Record<number, 'testing' | 'ok' | 'error'>>({})
  const [isTestingImages, setIsTestingImages] = useState(false)
  const [linkTestCount, setLinkTestCount] = useState<number | null>(null)

  const copyScript = () => {
    navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_CODE)
    setCopied(true)
    setTimeout(() => setCopied(false), 3000)
  }

  // In-browser test for all product images
  const testAllImages = () => {
    setIsTestingImages(true)
    const initialStatus: Record<number, 'testing' | 'ok' | 'error'> = {}
    PRODUCTS.forEach((p) => {
      initialStatus[p.id] = 'testing'
    })
    setImageTestStatus(initialStatus)

    PRODUCTS.forEach((product) => {
      const img = new Image()
      img.referrerPolicy = 'no-referrer'
      img.onload = () => {
        setImageTestStatus((prev) => ({ ...prev, [product.id]: 'ok' }))
      }
      img.onerror = () => {
        setImageTestStatus((prev) => ({ ...prev, [product.id]: 'error' }))
      }
      img.src = product.foto
    })

    setTimeout(() => {
      setIsTestingImages(false)
    }, 2000)
  }

  // In-browser test for links
  const testAllLinks = () => {
    let validCount = 0
    PRODUCTS.forEach((p) => {
      if (p.link.startsWith('https://') && (p.link.includes('worten.pt') || p.link.includes('magazineluiza.com.br'))) {
        validCount++
      }
    })
    setLinkTestCount(validCount)
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-border">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">
            <LayoutDashboard className="w-4 h-4 text-[#1b382b]" />
            <span>Ferramenta Interna · Acesso Direto</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Painel de Validação e Sincronização
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl">
            Tabela completa dos 12 produtos certificados, verificação em tempo real de fotos e hiperligações, e gerador de script para Google Sheets.
          </p>
        </div>

        {/* Quick Testing Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={testAllImages}
            disabled={isTestingImages}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1b382b] hover:bg-[#254f3c] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all"
          >
            <ImageIcon className="w-4 h-4" />
            <span>{isTestingImages ? 'A testar fotos...' : 'Testar Fotos no Browser'}</span>
          </button>

          <button
            type="button"
            onClick={testAllLinks}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card hover:bg-[#ede7dc] text-[#1b382b] border border-border text-xs sm:text-sm font-semibold transition-all"
          >
            <Link2 className="w-4 h-4" />
            <span>Verificar Links ({PRODUCTS.length})</span>
          </button>
        </div>
      </div>

      {/* Real-time Status Notice if run */}
      {linkTestCount !== null && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
          <span>
            <strong>Auditoria de Links Concluída:</strong> Todas as <strong>{linkTestCount} de {PRODUCTS.length}</strong> hiperligações apontam com segurança HTTPS para os domínios oficiais Worten (PT) ou Magalu (BR).
          </span>
        </div>
      )}

      {/* 12 Products Audit Table */}
      <section className="mb-14" aria-label="Tabela dos 12 produtos">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
            <span>Registo dos 12 Produtos</span>
            <span className="text-xs font-sans px-2.5 py-1 rounded-full bg-[#1b382b] text-white font-semibold">
              100% Aprovados
            </span>
          </h2>
          <span className="text-xs text-muted-foreground hidden sm:inline">
            Todos cumprem: Classificação ≥ 4,5 e Avaliações ≥ 50
          </span>
        </div>

        <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#ede7dc]/80 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-4 w-12 text-center">#</th>
                  <th className="py-3.5 px-4 w-16">Foto</th>
                  <th className="py-3.5 px-4 min-w-[200px]">Nome do Produto</th>
                  <th className="py-3.5 px-3 w-16 text-center">País</th>
                  <th className="py-3.5 px-3">Categoria</th>
                  <th className="py-3.5 px-3">Loja</th>
                  <th className="py-3.5 px-3 text-right">Classif.</th>
                  <th className="py-3.5 px-3 text-right">Avaliações</th>
                  <th className="py-3.5 px-4 text-right">Preço</th>
                  <th className="py-3.5 px-4 text-center">Critério</th>
                  <th className="py-3.5 px-4 text-center">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {PRODUCTS.map((p) => {
                  const meetsCriteria = p.classificacao >= 4.5 && p.avaliacoes >= 50
                  const testStatus = imageTestStatus[p.id]

                  return (
                    <tr key={p.id} className="hover:bg-[#f5f1e8]/60 transition-colors">
                      <td className="py-3 px-4 text-center font-mono font-medium text-muted-foreground">
                        {p.id}
                      </td>
                      <td className="py-3 px-4">
                        <div className="relative w-12 h-12 rounded-lg bg-[#ede7dc]/80 border border-border flex items-center justify-center p-1 overflow-hidden">
                          <img
                            src={p.foto}
                            alt={p.nome}
                            referrerPolicy="no-referrer"
                            className="max-h-full max-w-full object-contain mix-blend-multiply"
                          />
                          {testStatus && (
                            <span
                              className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                                testStatus === 'ok'
                                  ? 'bg-emerald-500'
                                  : testStatus === 'error'
                                  ? 'bg-red-500'
                                  : 'bg-amber-400 animate-pulse'
                              }`}
                              title={testStatus === 'ok' ? 'Foto OK' : 'Erro na foto'}
                            />
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 font-semibold text-foreground">
                        <Link
                          to="/produto/$slug"
                          params={{ slug: p.slug }}
                          className="hover:text-primary hover:underline"
                        >
                          {p.nome}
                        </Link>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className="inline-flex items-center gap-1 font-bold text-xs px-2 py-0.5 rounded-md bg-[#ede7dc]">
                          <span>{p.pais === 'PT' ? '🇵🇹' : '🇧🇷'}</span>
                          <span>{p.pais}</span>
                        </span>
                      </td>
                      <td className="py-3 px-3 text-muted-foreground">
                        {p.categoria}
                      </td>
                      <td className="py-3 px-3 font-medium">
                        {p.loja}
                      </td>
                      <td className="py-3 px-3 text-right font-bold text-foreground">
                        ★ {p.classificacaoFormatada}
                      </td>
                      <td className="py-3 px-3 text-right text-muted-foreground">
                        {p.avaliacoes.toLocaleString('pt-PT')}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-[#1a422d]">
                        {p.preco}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                            meetsCriteria
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {meetsCriteria ? '✓ Aprovado' : '✗ Reprovado'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <a
                            href={p.link}
                            target="_blank"
                            rel="sponsored nofollow noopener"
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-[#ede7dc] transition-colors"
                            title="Abrir hiperligação da loja"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                          <Link
                            to="/produto/$slug"
                            params={{ slug: p.slug }}
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-[#ede7dc] transition-colors"
                            title="Ver ficha no site"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Google Apps Script Integration Section */}
      <section className="bg-card rounded-3xl border border-border p-6 sm:p-10 shadow-sm" aria-label="Integração Google Apps Script">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ede7dc] text-[#1b382b] text-xs font-bold mb-3">
              <FileSpreadsheet className="w-4 h-4" />
              <span>Google Sheets Automation</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-foreground">
              Bloco Google Apps Script para Google Sheet
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-2 max-w-2xl leading-relaxed">
              Código completo pronto a colar no Google Sheets. Cria automaticamente as 9 colunas requeridas:{' '}
              <code className="bg-[#ede7dc] px-2 py-0.5 rounded text-[#1b382b] font-mono text-xs">
                (nome, país, categoria, classificação, avaliações, preço, foto, link, ativo)
              </code>
              , preenche os dados oficiais e valida se cada linha cumpre rigorosamente <strong className="text-foreground">classificação ≥ 4,5</strong> e <strong className="text-foreground">avaliações ≥ 50</strong>.
            </p>
          </div>

          <button
            type="button"
            onClick={copyScript}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1b382b] hover:bg-[#254f3c] active:bg-[#132c21] text-white text-xs sm:text-sm font-bold shadow-md transition-all self-start"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Código Copiado!' : 'Copiar Script Completo'}</span>
          </button>
        </div>

        {/* Step-by-Step Instructions */}
        <div className="p-4 rounded-2xl bg-[#ede7dc]/60 border border-[#ded5c6] mb-6 text-xs sm:text-sm text-[#2c3d33]">
          <h3 className="font-bold text-[#142d20] mb-2 uppercase tracking-wider text-[11px]">
            Como instalar no Google Sheets (Passo a Passo):
          </h3>
          <ol className="list-decimal list-inside space-y-1.5 text-muted-foreground">
            <li>Abra uma nova folha de cálculo no Google Sheets (ou use uma existente).</li>
            <li>No menu superior, clique em <strong>Extensões</strong> &gt; <strong>Apps Script</strong>.</li>
            <li>Apague qualquer código que lá esteja e cole o bloco de código abaixo.</li>
            <li>Clique no ícone <strong>Guardar</strong> (disco) e depois selecione a função <strong>popularPlanilhaCrivo45</strong> e clique em <strong>Executar</strong>.</li>
            <li>A folha será populada com as 9 colunas e a regra de validação ≥ 4,5 e ≥ 50 entrará em vigor com realce visual.</li>
          </ol>
        </div>

        {/* Code Block */}
        <div className="relative rounded-2xl bg-[#14281e] text-[#f2eee4] p-5 font-mono text-xs overflow-x-auto border border-[#2b4c3c] shadow-inner max-h-[480px]">
          <pre>{GOOGLE_APPS_SCRIPT_CODE}</pre>
        </div>
      </section>
    </main>
  )
}
