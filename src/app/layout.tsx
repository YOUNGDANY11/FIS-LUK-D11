import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import Providers from '@/components/providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'FIS-LUK-D11 - Aprende Física con Inteligencia Artificial',
  description: 'Plataforma educativa de física impulsada por inteligencia artificial conversacional y aprendizaje adaptativo',
  keywords: ['física', 'educación', 'IA', 'tutor', 'aprendizaje adaptativo'],
  viewport: 'width=device-width, initial-scale=1',
  authors: [{ name: 'FIS-LUK-D11 Team' }],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    siteName: 'FIS-LUK-D11',
    title: 'FIS-LUK-D11 - Aprende Física con Inteligencia Artificial',
    description: 'Plataforma educativa de física impulsada por inteligencia artificial conversacional y aprendizaje adaptativo',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark">
      <body className={`${inter.className} bg-background text-foreground`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
