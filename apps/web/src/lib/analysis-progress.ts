// Espera da análise: a estimativa da barra e as frases (componente em components/analysis).
/** Frases da espera: só o que o produto faz de verdade. */
const COMMON_TIPS = [
  'A análise com IA só acontece com a sua autorização.',
  'Você sabia? A análise segue o que os sistemas de recrutamento (ATS) leem.',
  'Nada entra no seu currículo sem a sua aprovação.',
  'Seus documentos não são usados para treinar IA.',
];
const RESUME_TIP = 'Você sabia? Também analisamos o seu perfil do LinkedIn e sugerimos ajustes.';
const PROFILE_TIP = 'Você sabia? Também geramos um currículo para ATS a partir do que você já fez.';

/** Tempo de cada frase na tela. */
export const TIP_MS = 4500;

/**
 * Estimativa pelo tempo desde a criação da análise: a API só diz "processando" ou "pronta".
 * Anda rápido no começo, chega perto de 90% em um minuto e depois quase para, sem passar de 97%.
 * Só chega a 100% quando a análise fica pronta de verdade.
 */
export function estimateProgress(elapsedSeconds: number) {
  const t = Math.max(0, elapsedSeconds);
  return Math.min(97, 90 * (1 - Math.exp(-t / 20)) + 0.05 * t);
}

/** Frases da espera da geração do currículo. A primeira só quando ele parte de uma análise. */
export function generationTips(fromAnalysis: boolean) {
  return [
    ...(fromAnalysis ? ['Aplicando as recomendações da sua análise.'] : []),
    'Cada frase é conferida com o seu perfil.',
    'O que não tiver fonte no seu perfil fica marcado para você decidir.',
    'Você sabia? O currículo sai no formato que os sistemas de recrutamento (ATS) leem.',
    'Nada entra no seu currículo sem a sua aprovação.',
  ];
}

export function analysisTips(subject: string) {
  const extra = subject === 'perfil' ? PROFILE_TIP : RESUME_TIP;
  return [COMMON_TIPS[0]!, COMMON_TIPS[1]!, extra, COMMON_TIPS[2]!, COMMON_TIPS[3]!];
}
