import type { Metadata } from 'next';
import './globals.css';

import { Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';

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

export const metadata: Metadata = {
  title: 'Killa Digital',
  description:
    'Desarrollo web, sistemas personalizados, tiendas online y controles de asistencia biométrico.',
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
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
