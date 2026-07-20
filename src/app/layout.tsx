import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { AppProviders } from '@/components/providers/AppProviders';
import { Toaster } from '@/components/ui/Toaster';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const display = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const SITE_URL = 'https://pedeimprime3d.pt';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Pede Imprime 3D — Impressão 3D Premium & Fabrico Aditivo',
    template: '%s · Pede Imprime 3D',
  },
  description:
    'E-commerce premium de impressão 3D em Portugal. Prototipagem rápida, peças funcionais, filamentos, impressoras e serviços de engenharia sob medida.',
  keywords: [
    'impressão 3D',
    'Pede Imprime 3D',
    'prototipagem',
    'fabrico aditivo',
    'filamento PLA',
    'impressoras 3D',
    'peças 3D Portugal',
  ],
  authors: [{ name: 'Pede Imprime 3D' }],
  creator: 'Pede Imprime 3D',
  publisher: 'Pede Imprime 3D',
  applicationName: 'Pede Imprime 3D',
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    url: SITE_URL,
    siteName: 'Pede Imprime 3D',
    title: 'Pede Imprime 3D — Impressão 3D Premium & Fabrico Aditivo',
    description:
      'Prototipagem rápida, peças funcionais e serviços de engenharia sob medida. Tecnologia de impressão 3D ao nível seguinte.',
    images: [
      {
        url: '/icon.svg',
        width: 1200,
        height: 630,
        alt: 'Pede Imprime 3D',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pede Imprime 3D — Impressão 3D Premium',
    description:
      'E-commerce premium de impressão 3D e fabrico aditivo. Prototipagem, peças, filamentos e serviços de engenharia.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  category: 'technology',
};

export const viewport: Viewport = {
  themeColor: '#ff5c00',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT" className={`${inter.variable} ${display.variable}`}>
      <body className="bg-ink-950 text-ink-50 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-brand-500 focus:text-white focus:px-4 focus:py-2 focus:rounded-full"
        >
          Saltar para o conteúdo
        </a>
        <AppProviders>
          <SmoothScroll>
            <ScrollProgress />
            <SiteHeader />
            <main id="main">{children}</main>
            <SiteFooter />
          </SmoothScroll>
          <Toaster />
        </AppProviders>
      </body>
    </html>
  );
}
