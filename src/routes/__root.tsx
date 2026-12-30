import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { NotFoundPage } from '@/components/error-pages'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

import '../styles.css'

const siteName = 'Crivo 4,5 · Recomendações PT & BR com Classificação ≥ 4,5★'
const siteDescription =
  'Loja curada de recomendações de compras em Portugal e no Brasil. Filtro rigoroso: apenas produtos com classificação mínima de 4,5 e mais de 50 avaliações reais comprovadas.'
const canonicalUrl = 'https://crivo45.netlify.app/'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: siteName,
      },
      {
        name: 'description',
        content: siteDescription,
      },
      {
        property: 'og:title',
        content: siteName,
      },
      {
        property: 'og:description',
        content: siteDescription,
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:url',
        content: canonicalUrl,
      },
      {
        property: 'og:locale',
        content: 'pt_PT',
      },
      {
        property: 'og:site_name',
        content: 'Crivo 4,5',
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content: siteName,
      },
      {
        name: 'twitter:description',
        content: siteDescription,
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: canonicalUrl,
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700;9..144,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
      },
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/favicon.svg',
      },
      {
        rel: 'icon',
        sizes: '32x32',
        href: '/favicon.ico',
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFoundPage,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen flex flex-col bg-[#faf7f2] text-[#17281f]">
        <TooltipProvider>
          <Header />
          <div className="flex-grow">{children}</div>
          <Footer />
        </TooltipProvider>
        <Toaster />
        <Scripts />
      </body>
    </html>
  )
}
