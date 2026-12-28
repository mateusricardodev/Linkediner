/**
 * Tema escolhido pela pessoa: Sistema, Claro ou Escuro, guardado só neste aparelho. "Sistema" não
 * grava nada e deixa o tema seguir o prefers-color-scheme (ADR 0011).
 */
export type Theme = 'system' | 'light' | 'dark';

export const THEME_KEY = 'linkediner-tema';
/** Marca da primeira visita da sessão: depois dela, anel e barras aparecem prontos. */
export const SEEN_KEY = 'linkediner-visto';

export function parseTheme(value: string | null | undefined): Theme {
  return value === 'light' || value === 'dark' ? value : 'system';
}

export function applyTheme(root: HTMLElement, theme: Theme): void {
  if (theme === 'system') delete root.dataset.theme;
  else root.dataset.theme = theme;
}

export function readTheme(): Theme {
  try {
    return parseTheme(localStorage.getItem(THEME_KEY));
  } catch {
    return 'system';
  }
}

export function writeTheme(theme: Theme): void {
  try {
    if (theme === 'system') localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* sem armazenamento (navegação privada antiga): vale só nesta página */
  }
}

/**
 * Roda no <head>, antes da primeira pintura: aplica o tema escolhido (sem piscar) e marca se a
 * sessão já viu as animações de entrada. Curto de propósito, e sem depender de nada.
 */
export const PREFS_SCRIPT = `(function(){try{var d=document.documentElement,t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(t==="light"||t==="dark")d.dataset.theme=t;if(sessionStorage.getItem(${JSON.stringify(SEEN_KEY)}))d.dataset.seen=""}catch(e){}})()`;
