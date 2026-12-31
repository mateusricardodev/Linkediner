import { describe, expect, it } from 'vitest';
import { analysisTips, estimateProgress, generationTips } from './analysis-progress';

describe('estimateProgress', () => {
  it('começa em zero e sobe sempre', () => {
    expect(estimateProgress(0)).toBe(0);
    let previous = 0;
    for (let t = 1; t <= 600; t += 1) {
      const value = estimateProgress(t);
      expect(value).toBeGreaterThanOrEqual(previous);
      previous = value;
    }
  });

  it('chega perto de 90% em um minuto', () => {
    expect(estimateProgress(60)).toBeGreaterThan(85);
    expect(estimateProgress(60)).toBeLessThan(92);
  });

  it('nunca chega a 100% sozinha', () => {
    expect(estimateProgress(3600)).toBe(97);
  });

  it('trata tempo negativo como zero', () => {
    expect(estimateProgress(-30)).toBe(0);
  });
});

describe('analysisTips', () => {
  it('no currículo, cita a análise do LinkedIn', () => {
    expect(analysisTips('currículo').some((tip) => tip.includes('LinkedIn'))).toBe(true);
  });

  it('no perfil do LinkedIn, cita o currículo para ATS em vez de si mesma', () => {
    const tips = analysisTips('perfil');
    expect(tips.some((tip) => tip.includes('perfil do LinkedIn'))).toBe(false);
    expect(tips.some((tip) => tip.includes('currículo para ATS'))).toBe(true);
  });
});

describe('generationTips', () => {
  it('cita a análise só quando o currículo parte de uma', () => {
    expect(generationTips(true)[0]).toMatch(/recomendações da sua análise/);
    expect(generationTips(false).some((tip) => tip.includes('análise'))).toBe(false);
  });
});
