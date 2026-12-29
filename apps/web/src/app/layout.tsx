import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter-tight/600.css';
import '@linkediner/ui/tokens.css';
import '@linkediner/ui/base.css';
import '@linkediner/ui/motion.css';
import { Providers } from '../components/providers';
import { PREFS_SCRIPT } from '../lib/theme';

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

/**
 * Sem JavaScript, o que começa escondido para animar (opacidade zero, anel vazio) apareceria vazio:
 * mostra tudo de uma vez, para buscadores e leitores verem o mesmo que uma pessoa.
 */
const NO_SCRIPT_CSS =
  '[style*="opacity:0"]{opacity:1!important;transform:none!important}' +
  '.ring-draw{stroke-dashoffset:var(--ring-final)!important}';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // data-scroll-behavior: o Next tira a rolagem suave na troca de página e devolve depois.
    // suppressHydrationWarning: o script do <head> põe data-theme e data-seen antes do React chegar.
    <html lang="pt-BR" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Tema escolhido e primeira visita da sessão, aplicados antes da primeira pintura. */}
        <script dangerouslySetInnerHTML={{ __html: PREFS_SCRIPT }} />
      </head>
      <body>
        <noscript>
          <style>{NO_SCRIPT_CSS}</style>
        </noscript>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
