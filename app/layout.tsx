import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const SITE_URL = 'https://killa.digital';
const SITE_NAME = 'Killa Digital';
const DEFAULT_TITLE =
  'Killa Digital | Desarrollo web, sistemas y software a medida';
const DEFAULT_DESCRIPTION =
  'Desarrollo web, sistemas personalizados, tiendas online y control de asistencia biométrico. Transformamos tus ideas en soluciones digitales.';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f172a',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'desarrollo web',
    'diseño web',
    'sistemas web a medida',
    'tiendas online',
    'ecommerce',
    'control de asistencia biométrico',
    'desarrollo de software',
    'Killa Digital',
    'Lima Perú',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: '/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'Killa Digital — Desarrollo web, sistemas y software a medida',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ['/og-image.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logotipo-kd.webp`,
  description: DEFAULT_DESCRIPTION,
  areaServed: ['PE', 'LATAM'],
  sameAs: [
    'https://www.linkedin.com/company/killa-digital',
    'https://www.instagram.com/killa.digital.latam',
    'https://www.facebook.com/killadigital',
    'https://www.tiktok.com/@killadigitallatam',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-dvh bg-slate-950 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
