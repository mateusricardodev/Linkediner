import { describe, expect, it } from 'vitest';
import { isSheet, mobileTabIndex, sidebarTabIndex, slotOf } from './navigation';

describe('mobileTabIndex', () => {
  it('marca a aba da rota e das telas dentro dela', () => {
    expect(mobileTabIndex('/inicio')).toBe(0);
    expect(mobileTabIndex('/vagas/123')).toBe(1);
    expect(mobileTabIndex('/candidaturas')).toBe(2);
  });

  it('põe em Mais o que fica dentro de Mais', () => {
    for (const path of ['/mais', '/analise-linkedin', '/curriculo/abc', '/perfil', '/conta']) {
      expect(mobileTabIndex(path)).toBe(3);
    }
  });

  it('não marca aba na ação principal', () => {
    expect(mobileTabIndex('/analise-curriculo')).toBe(-1);
  });

  it('não confunde rotas com o mesmo começo', () => {
    expect(mobileTabIndex('/vagas-antigas')).toBe(-1);
  });
});

describe('sidebarTabIndex', () => {
  it('marca a linha da rota', () => {
    expect(sidebarTabIndex('/analise-linkedin/x')).toBe(3);
    expect(sidebarTabIndex('/perfil')).toBe(-1);
  });
});

describe('slotOf', () => {
  it('pula o lugar do meio, que é da ação principal', () => {
    expect([0, 1, 2, 3].map(slotOf)).toEqual([0, 1, 3, 4]);
  });
});

describe('isSheet', () => {
  it('abre as telas de detalhe como folhas', () => {
    expect(isSheet('/vagas/123')).toBe(true);
    expect(isSheet('/analise-curriculo/abc')).toBe(true);
    expect(isSheet('/vagas')).toBe(false);
    expect(isSheet('/perfil')).toBe(false);
  });
});
