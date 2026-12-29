import { describe, expect, it } from 'vitest';
import { parseTheme, PREFS_SCRIPT, THEME_KEY } from './theme';

describe('parseTheme', () => {
  it('aceita só claro e escuro, e o resto vira sistema', () => {
    expect(parseTheme('light')).toBe('light');
    expect(parseTheme('dark')).toBe('dark');
    expect(parseTheme(null)).toBe('system');
    expect(parseTheme('roxo')).toBe('system');
  });
});

describe('PREFS_SCRIPT', () => {
  it('lê a mesma chave que o seletor grava', () => {
    expect(PREFS_SCRIPT).toContain(JSON.stringify(THEME_KEY));
  });

  it('é JavaScript válido', () => {
    expect(() => new Function(PREFS_SCRIPT)).not.toThrow();
  });
});
