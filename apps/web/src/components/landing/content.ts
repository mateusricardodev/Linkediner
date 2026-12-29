/**
 * Textos da página pública. Descrevem só o que o produto faz hoje; os exemplos usam dados fictícios.
 */
export const SIGN_UP = '/criar-conta';

/** Seções com atalho no cabeçalho, na ordem da página. */
export const SECTIONS = [
  { id: 'recursos', label: 'Recursos' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'planos', label: 'Planos' },
  { id: 'perguntas', label: 'Perguntas' },
] as const;

export const trust = [
  'Não pedimos sua senha do LinkedIn',
  'Nada é inventado: o que não está no currículo vira sugestão',
  'Nenhuma candidatura sai sem a sua aprovação',
  'Seus documentos não treinam IA e podem ser excluídos quando quiser',
];

export const features = [
  {
    id: 'analise',
    eyebrow: 'Análise do perfil',
    title: 'Veja o que está tirando pontos do seu currículo',
    text: 'Lemos o seu currículo e o PDF do LinkedIn, separamos experiências, competências e resultados, e calculamos um score de 0 a 100. Cada ponto tem um motivo, e cada lacuna vem com o que fazer.',
    bullets: [
      'Score explicável, com pontos fortes e lacunas',
      'Recomendações concretas, como incluir resultados medidos',
      'Idade, gênero e outros dados sensíveis não entram na conta',
    ],
    preview: 'recommendations',
  },
  {
    id: 'curriculo',
    eyebrow: 'Currículo para ATS',
    title: 'Um currículo que os filtros de recrutamento conseguem ler',
    text: 'Reescrevemos seus tópicos com verbos de ação e destaque para resultados, sempre a partir do que você já fez. Você revisa frase por frase e exporta em PDF ou DOCX, em uma coluna e com texto selecionável.',
    bullets: [
      'Cada frase aponta de onde veio no seu currículo',
      'O que não dá para comprovar fica marcado para você confirmar',
      'Exportação em PDF e DOCX no formato que os ATS leem melhor',
    ],
    preview: 'resume',
  },
  {
    id: 'vagas',
    eyebrow: 'Vagas compatíveis',
    title: 'Saiba o quanto cada vaga combina com você',
    text: 'Cole o texto ou o link de uma vaga de qualquer site e veja o que combina e o que falta. Nos planos pagos, também buscamos vagas novas para o seu objetivo direto no site das empresas.',
    bullets: [
      'Compatibilidade com os requisitos, explicada item por item',
      'Suas avaliações ajustam a ordem das próximas vagas',
      'Vagas recém-publicadas no site das empresas, nos planos pagos',
    ],
    preview: 'jobs',
  },
  {
    id: 'candidaturas',
    eyebrow: 'Candidaturas',
    title: 'Material por vaga e tudo organizado em um lugar',
    text: 'Para cada vaga, gere um currículo adaptado, uma carta de apresentação e respostas para o formulário. Depois acompanhe cada candidatura, do envio à resposta.',
    bullets: [
      'Currículo adaptado, carta e respostas, conferidos com os seus fatos',
      'Pergunta sem base no seu perfil fica para você responder',
      'Painel com o que precisa da sua atenção',
    ],
    preview: 'applications',
  },
] as const;

export const steps = [
  {
    title: 'Envie seu currículo',
    text: 'PDF ou DOCX, e se quiser o PDF do seu perfil do LinkedIn.',
  },
  {
    title: 'Veja seu score',
    text: 'Pontos fortes, lacunas e o que fazer para melhorar cada uma.',
  },
  {
    title: 'Gere o currículo ATS',
    text: 'Revise as frases, confirme as sugestões e exporte.',
  },
  {
    title: 'Candidate-se e acompanhe',
    text: 'Compare com a vaga, gere o material e acompanhe o retorno.',
  },
];

export const plans = [
  {
    name: 'Gratuito',
    note: 'Para conhecer',
    highlight: false,
    items: [
      '3 análises de currículo por mês',
      '1 currículo melhorado por mês',
      '10 vagas importadas por mês',
      '3 candidaturas assistidas por mês',
      'Exportação com marca d’água',
    ],
  },
  {
    name: 'Pro',
    note: 'Para quem está buscando agora',
    highlight: true,
    items: [
      '20 análises de currículo por mês',
      'Currículos melhorados sem limite prático',
      '30 currículos adaptados, cartas e respostas por mês',
      '300 vagas importadas por mês',
      '60 candidaturas assistidas por mês',
      'Vagas encontradas automaticamente para o seu objetivo',
      'Exportação sem marca d’água',
    ],
  },
  {
    name: 'Avançado',
    note: 'Para quem se candidata em volume',
    highlight: false,
    items: [
      '60 análises de currículo por mês',
      'Currículos melhorados sem limite prático',
      '100 currículos adaptados, cartas e respostas por mês',
      '1.000 vagas importadas por mês',
      '200 candidaturas assistidas por mês',
      'Vagas encontradas automaticamente para o seu objetivo',
      'Exportação sem marca d’água',
    ],
  },
];

export const faq = [
  {
    q: 'Preciso entrar com a minha conta do LinkedIn?',
    a: 'Não. Você envia o seu currículo e, se quiser, o PDF que o próprio LinkedIn gera em “Mais” > “Salvar como PDF”. Não pedimos a sua senha nem acessamos a sua conta.',
  },
  {
    q: 'A IA pode inventar experiências no meu currículo?',
    a: 'Cada frase gerada precisa apontar para algo que está nos seus documentos. Números, empresas e tecnologias que não aparecem neles viram sugestões marcadas, e só entram no currículo se você confirmar.',
  },
  {
    q: 'O score indica a minha chance de ser contratado?',
    a: 'Não. Ele mede a qualidade e a preparação do perfil, como resultados medidos, datas e competências. A compatibilidade com uma vaga também não indica chance de contratação.',
  },
  {
    q: 'O LinkedIner se candidata às vagas por mim?',
    a: 'Nada é enviado sem a sua aprovação. Preparamos o material e o passo a passo, e você revisa e aprova cada candidatura.',
  },
  {
    q: 'O que acontece com os meus documentos?',
    a: 'Os arquivos ficam guardados por até 30 dias e não são usados para treinar modelos de IA. Você pode excluir os documentos ou a conta inteira quando quiser.',
  },
  {
    q: 'É de graça?',
    a: 'O plano gratuito permite analisar o currículo, gerar uma versão melhorada e acompanhar algumas candidaturas por mês, sem cartão de crédito.',
  },
];
