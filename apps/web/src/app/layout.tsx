import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@linkediner/ui/tokens.css';
import '@linkediner/ui/base.css';
import '@linkediner/ui/motion.css';

export const metadata: Metadata = {
  title: 'LinkedIner',
  description: 'Copiloto de carreira para profissionais de tecnologia.',
};

/** A barra do navegador acompanha o fundo de cada tema (creme no claro, ink no escuro). */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F3EEE3' },
    { media: '(prefers-color-scheme: dark)', color: '#111111' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
