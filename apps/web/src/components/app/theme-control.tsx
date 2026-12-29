'use client';

import { Desktop, Moon, Sun } from '@phosphor-icons/react/dist/ssr';
import { useLayoutEffect, useState } from 'react';
import { applyTheme, readTheme, writeTheme, type Theme } from '../../lib/theme';
import { withThemeTransition } from '../../lib/theme-transition';
import { SegmentedControl } from './segmented-control';

/** A barra do navegador acompanha a escolha; em "Sistema", volta para as cores por media query. */
function setThemeColor(theme: Theme) {
  const colors = { light: '#F3EEE3', dark: '#111111' } as const;
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    meta.dataset.original ??= meta.content;
    meta.content = theme === 'system' ? meta.dataset.original : colors[theme];
  });
}

/** Escolha do tema: Sistema, Claro ou Escuro. Fica guardada neste aparelho. */
export function ThemeControl() {
  const [theme, setTheme] = useState<Theme>('system');

  // Lê a escolha guardada e reaplica: no desenvolvimento, o React tira do <html> o que o script pôs.
  useLayoutEffect(() => {
    const saved = readTheme();
    applyTheme(document.documentElement, saved);
    setTheme(saved);
  }, []);

  function choose(next: Theme) {
    if (next === theme) return;
    setTheme(next);
    writeTheme(next);
    withThemeTransition(() => {
      applyTheme(document.documentElement, next);
      setThemeColor(next);
    });
  }

  return (
    <SegmentedControl<Theme>
      label="Tema"
      value={theme}
      onChange={choose}
      segments={[
        { id: 'system', label: 'Sistema', icon: <Desktop size={18} aria-hidden /> },
        { id: 'light', label: 'Claro', icon: <Sun size={18} aria-hidden /> },
        { id: 'dark', label: 'Escuro', icon: <Moon size={18} aria-hidden /> },
      ]}
    />
  );
}
