import {
  CeliArticle,
  CeliRoutePath,
  CeliServiceCardItem,
  CeliServiceDetailPage,
  CeliServicePageSlug,
  QuoteRequest,
} from '../types/celi';

export const CELI_ASSETS = {
  logoDefault: '/assets/clinic/celimed-logo.png',
  logoOriginal: '/assets/aistudio/LOGO_-_CELIMEDICINA_3d2186a8.png',
  clinicConsultorio: '/assets/clinic/consultorio.jpg',
  clinicExamesComplementares: '/assets/clinic/exames-complementares.jpg',
  clinicAudiometria: '/assets/clinic/audiometria.jpg',
  clinicLaboratorio: '/assets/clinic/laboratorio.jpg',
  heroSst: '/src/assets/images/celi_hero_sst_1795806628389.jpg',
  aboutClinic: '/assets/clinic/consultorio.jpg',
  corporateReception: '/src/assets/images/celi_about_clinic_1795806629431.jpg',
  medicalConsultation: '/src/assets/images/service_workplace_ergonomics_1795782917565.jpg',
  workplaceSafety: '/src/assets/images/celi_workplace_safety_1795806629477.jpg',
  occupationalClinic: '/assets/clinic/exames-complementares.jpg',
  clinicalReview: '/src/assets/images/service_judicial_pericia_1795782917170.jpg',
  servicePgr: '/src/assets/images/srv_pgr_risks_1796037816029.jpg',
  servicePcmso: '/src/assets/images/srv_pcmso_medical_1796037816952.jpg',
  serviceLtcat: '/src/assets/images/srv_ltcat_measurements_1796037817878.jpg',
  serviceGestaoSst: '/src/assets/images/srv_gestao_sst_1796037819271.jpg',
  serviceEsocial: '/src/assets/images/srv_esocial_digital_1796037818765.jpg',
  serviceLaudosTecnicos: '/src/assets/images/srv_laudos_tecnicos_1796037818679.jpg',
};

export const CELI_CLINIC_PHOTOS = [
  {
    id: 'clinic-consultorio',
    title: 'Consultório Médico Ocupacional',
    caption: 'Atendimento clínico ocupacional para exames admissionais, periódicos e demissionais.',
    url: '/assets/clinic/consultorio.jpg',
  },
  {
    id: 'clinic-exames-complementares',
    title: 'ECG, EEG e Espirometria',
    caption: 'Sala equipada para eletrocardiograma, eletroencefalograma e espirometria ocupacional.',
    url: '/assets/clinic/exames-complementares.jpg',
  },
  {
    id: 'clinic-audiometria',
    title: 'Sala de Audiometria',
    caption: 'Cabine audiométrica e equipamento calibrado para monitoramento auditivo ocupacional.',
    url: '/assets/clinic/audiometria.jpg',
  },
  {
    id: 'clinic-laboratorio',
    title: 'Laboratório e Sala de Coleta',
    caption: 'Estrutura própria preparada para coleta de exames laboratoriais ocupacionais.',
    url: '/assets/clinic/laboratorio.jpg',
  },
];

/**
 * Configurações institucionais editáveis da Celimedicina.
 * Mantenha apenas informações confirmadas pela empresa.
 */
export const CELI_CONFIG = {
  brandShort: 'Celimed',
  brandFull: 'Celimedicina',
  legalName: 'Celimedicina Gestão em Saúde Ocupacional Ltda',
  domain: 'https://celimedicinaocupacional.com.br',
  email: 'contato@celimedicinaocupacional.com.br',
  addressDisplay: 'Rua Espírito Santo, nº 505, 10º Andar — Centro, Belo Horizonte / MG · CEP 30160-031',
  googleProfileUrl:
    'https://www.google.com/search?q=Celimedicina+Gest%C3%A3o+Ocupacional+LTDA#lrd=0xa6990f19d03d77:0xa99848f3d975f318,1,,,,',
  googleWriteReviewUrl:
    'https://www.google.com/search?q=Celimedicina+Gest%C3%A3o+Ocupacional+LTDA#lrd=0xa6990f19d03d77:0xa99848f3d975f318,3,,,,',
  whatsappDigits: '5531996435481',
  phoneDisplay: '(31) 99643-5481',
  socialLinks: {
    linkedin: '',
    instagram: '',
  },
};

export function getCeliWhatsAppUrl(customMessage?: string): string {
  const text =
    customMessage ||
    'Olá, equipe Celimedicina! Gostaria de solicitar informações sobre Medicina Ocupacional e Segurança do Trabalho.';
  return `https://wa.me/${CELI_CONFIG.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

export const CELI_SERVICES_CARDS: CeliServiceCardItem[] = [
  {
    id: 'pgr',
    name: 'PGR — Programa de Gerenciamento de Riscos',
    shortTag: 'NR-01',
    description:
      'Levantamento de perigos, avaliação de riscos ocupacionais e plano de ação estruturado conforme a Norma Regulamentadora nº 01.',
    iconName: 'ShieldCheck',
    targetPage: 'pgr',
  },
  {
    id: 'pcmso',
    name: 'PCMSO — Programa de Controle Médico de Saúde Ocupacional',
    shortTag: 'NR-07',
    description:
      'Planejamento médico anual de rastreamento, prevenção e monitoramento clínico da saúde dos colaboradores de acordo com os riscos do PGR.',
    iconName: 'Stethoscope',
    targetPage: 'pcmso',
  },
  {
    id: 'ltcat',
    name: 'LTCAT — Laudo Técnico das Condições Ambientais do Trabalho',
    shortTag: 'Previdenciário',
    description:
      'Avaliação técnica qualitativa e quantitativa dos agentes ambientais para embasamento previdenciário, PPP e eventos do eSocial.',
    iconName: 'FileSpreadsheet',
    targetPage: 'ltcat',
  },
  {
    id: 'aso',
    name: 'ASO — Atestado de Saúde Ocupacional',
    shortTag: 'Aptidão Clínica',
    description:
      'Emissão padronizada de atestados de aptidão física e mental vinculados ao PCMSO, com clareza documental para o RH e contabilidade.',
    iconName: 'ClipboardCheck',
    targetPage: 'aso',
  },
  {
    id: 'exames-admissionais',
    name: 'Exames admissionais',
    shortTag: 'Contratação',
    description:
      'Avaliação clínica e complementar prévia ao início das atividades para verificar compatibilidade entre saúde e função.',
    iconName: 'UserPlus',
    targetPage: 'exames-ocupacionais',
  },
  {
    id: 'exames-periodicos',
    name: 'Exames periódicos',
    shortTag: 'Monitoramento',
    description:
      'Acompanhamento programado conforme periodicidade definida no PCMSO para prevenção de agravos ocupacionais.',
    iconName: 'CalendarCheck',
    targetPage: 'exames-ocupacionais',
  },
  {
    id: 'exames-demissionais',
    name: 'Exames demissionais',
    shortTag: 'Desligamento',
    description:
      'Avaliação clínica obrigatória no encerramento do vínculo empregatício, documentando as condições de saúde no desligamento.',
    iconName: 'UserMinus',
    targetPage: 'exames-ocupacionais',
  },
  {
    id: 'exames-retorno',
    name: 'Exames de retorno ao trabalho',
    shortTag: 'Pós-afastamento',
    description:
      'Avaliação médica realizada antes do retorno às atividades após afastamento igual ou superior a 30 dias por motivo de saúde.',
    iconName: 'Activity',
    targetPage: 'exames-ocupacionais',
  },
  {
    id: 'exames-mudanca',
    name: 'Exames de mudança de riscos ocupacionais',
    shortTag: 'Alteração de Função',
    description:
      'Avaliação clínica prévia sempre que houver transferência de setor ou alteração das exposições ocupacionais do colaborador.',
    iconName: 'RefreshCw',
    targetPage: 'exames-ocupacionais',
  },
  {
    id: 'gestao-sst-esocial',
    name: 'Gestão de SST e eSocial',
    shortTag: 'S-2210 · S-2220 · S-2240',
    description:
      'Organização integrada de prazos, vencimentos de exames e suporte técnico na geração e conferência dos eventos de SST no eSocial.',
    iconName: 'Database',
    targetPage: 'esocial',
  },
  {
    id: 'laudos-tecnicos',
    name: 'Laudos técnicos',
    shortTag: 'NR-15 · NR-16',
    description:
      'Elaboração de laudos de insalubridade, periculosidade e avaliações ambientais com medições técnicas fundamentadas.',
    iconName: 'FileCheck2',
    targetPage: 'laudos-tecnicos',
  },
  {
    id: 'consultoria-sst',
    name: 'Consultoria em Segurança do Trabalho',
    shortTag: 'Assessoria Técnica',
    description:
      'Acompanhamento técnico para implantação de medidas preventivas, adequação a Normas Regulamentadoras e apoio ao RH.',
    iconName: 'HardHat',
    targetPage: 'consultoria-sst',
  },
];

export const CELI_DIFFERENTIALS = [
  {
    index: '01',
    title: 'Atendimento especializado',
    description:
      'Equipe técnica dedicada à Medicina Ocupacional e Segurança do Trabalho, com comunicação direta com RH, gestores e contadores.',
  },
  {
    index: '02',
    title: 'Gestão organizada de documentos',
    description:
      'Estruturação clara de programas, laudos e atestados para facilitar auditorias internas, conferências contábeis e rotinas trabalhistas.',
  },
  {
    index: '03',
    title: 'Acompanhamento de obrigações legais',
    description:
      'Monitoramento contínuo de vigências do PGR, PCMSO, exames periódicos e rotinas ligadas às Normas Regulamentadoras e eSocial.',
  },
  {
    index: '04',
    title: 'Suporte técnico',
    description:
      'Orientação objetiva para esclarecer dúvidas do departamento pessoal, gestores operacionais e escritórios de contabilidade.',
  },
  {
    index: '05',
    title: 'Soluções personalizadas',
    description:
      'Dimensionamento dos programas e exames de acordo com o grau de risco, porte da equipe e realidade operacional de cada empresa.',
  },
  {
    index: '06',
    title: 'Atendimento empresarial',
    description:
      'Fluxo pensado para a agilidade corporativa, respeitando prazos de admissão, desligamento e rotinas de Recursos Humanos.',
  },
];

export const CELI_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Entre em contato',
    description:
      'Envie os dados básicos da sua empresa pelo formulário de orçamento ou fale diretamente via WhatsApp comercial.',
  },
  {
    step: '02',
    title: 'Conhecemos as necessidades da empresa',
    description:
      'Entendemos o segmento, o número aproximado de colaboradores, os cargos existentes e os programas já vigentes.',
  },
  {
    step: '03',
    title: 'Estruturamos a solução adequada',
    description:
      'Apresentamos uma proposta comercial clara contemplando programas legais, exames ocupacionais e gestão de SST necessários.',
  },
  {
    step: '04',
    title: 'Realizamos o acompanhamento dos serviços',
    description:
      'Executamos os levantamentos, exames, entregas documentais e acompanhamos os prazos e atualizações contínuas da empresa.',
  },
];

export const CELI_SEGMENTS = [
  {
    name: 'Indústrias',
    detail: 'Gestão de riscos físicos, químicos, ruído, ergonomia e controle periódico rigoroso.',
  },
  {
    name: 'Construção civil',
    detail: 'Programas alinhados a frentes de obra, trabalho em altura, ruído e exames específicos.',
  },
  {
    name: 'Comércio',
    detail: 'Agilidade em exames admissionais, demissionais e controle organizado de PGR e PCMSO.',
  },
  {
    name: 'Empresas de serviços',
    detail: 'Atendimento adaptado a equipes externas, terceirizados e múltiplos ambientes.',
  },
  {
    name: 'Escritórios e empresas administrativas',
    detail: 'Foco em ergonomia, riscos psicossociais previstos na NR-01 e saúde preventiva.',
  },
  {
    name: 'Transportadoras',
    detail: 'Controle de aptidão clínica, exames complementares e gestão documental de motoristas.',
  },
  {
    name: 'Pequenas e médias empresas',
    detail: 'Soluções dimensionadas ao porte do negócio, com suporte próximo para RH e contabilidade.',
  },
];

export const CELI_SERVICE_DETAIL_PAGES: Record<CeliServicePageSlug, CeliServiceDetailPage> = {
  pgr: {
    slug: 'pgr',
    route: '/servicos/pgr',
    seoTitle: 'PGR — Programa de Gerenciamento de Riscos | Celimedicina',
    seoDescription:
      'Elaboração e gestão do PGR (NR-01) para empresas. Inventário de riscos ocupacionais e plano de ação técnico com a Celimedicina.',
    title: 'PGR — Programa de Gerenciamento de Riscos',
    subtitle: 'Inventário de riscos ocupacionais e plano de ação estruturado conforme a NR-01.',
    normativeReference: 'Norma Regulamentadora nº 01 (NR-01)',
    overview:
      'O Programa de Gerenciamento de Riscos (PGR) é o instrumento base da Segurança do Trabalho nas empresas. Composto pelo Inventário de Riscos Ocupacionais e pelo Plano de Ação, orienta a prevenção de acidentes, doenças relacionadas ao trabalho e serve de base direta para a elaboração do PCMSO.',
    highlights: [
      'Identificação detalhada de perigos e riscos físicos, químicos, biológicos, ergonômicos e de acidentes',
      'Estruturação do Inventário de Riscos por setor e Grupo de Exposição Similar (GES)',
      'Elaboração de Plano de Ação com cronograma, responsáveis e medidas de controle',
      'Integração técnica com o PCMSO e informações para o eSocial',
    ],
    companyBenefits: [
      'Visão organizada dos riscos reais presentes nos postos de trabalho',
      'Base técnica para tomada de decisão de gestores e lideranças operacionais',
      'Alinhamento documental contínuo com as exigências da NR-01',
    ],
    whenNeeded: [
      'Empresas com colaboradores contratados sob regime CLT de qualquer porte',
      'Abertura de novos setores, mudança de processos produtivos ou alterações de layout',
      'Atualização periódica prevista na legislação ou revisão após alterações ambientais',
    ],
    faqs: [
      {
        question: 'O PGR substituiu o antigo PPRA?',
        answer:
          'Sim. Desde a atualização da NR-01, o PGR passou a ser o programa obrigatório para gerenciamento de riscos ocupacionais, integrando a visão contínua de prevenção.',
      },
      {
        question: 'O PGR tem relação com o PCMSO?',
        answer:
          'Sim. Os riscos levantados no PGR fundamentam os exames clínicos e complementares definidos pelo médico coordenador no PCMSO.',
      },
    ],
    imagePath: CELI_ASSETS.servicePgr,
    imageAlt: 'Engenheira de segurança do trabalho realizando levantamento de riscos do PGR em ambiente industrial',
  },
  pcmso: {
    slug: 'pcmso',
    route: '/servicos/pcmso',
    seoTitle: 'PCMSO — Programa de Controle Médico de Saúde Ocupacional | Celimedicina',
    seoDescription:
      'Elaboração e coordenação do PCMSO (NR-07) para empresas. Controle de exames ocupacionais e saúde corporativa com a Celimedicina.',
    title: 'PCMSO — Programa de Controle Médico de Saúde Ocupacional',
    subtitle: 'Planejamento clínico preventivo integrado aos riscos identificados no PGR.',
    normativeReference: 'Norma Regulamentadora nº 07 (NR-07)',
    overview:
      'O PCMSO estabelece as diretrizes médicas para rastreamento e monitoramento da saúde dos colaboradores em função dos riscos ocupacionais mapeados pela empresa. Seu foco é a preservação da saúde laboral e a detecção precoce de alterações relacionadas ao trabalho.',
    highlights: [
      'Planejamento de exames clínicos e complementares por cargo e setor',
      'Definição objetiva da periodicidade de acompanhamento médico',
      'Critérios para emissão do ASO e orientações de conduta preventiva',
      'Relatório analítico anual consolidado conforme a NR-07',
    ],
    companyBenefits: [
      'Previsibilidade no agendamento e controle de vencimento de exames',
      'Redução de inconsistências documentais entre funções e exames realizados',
      'Apoio médico contínuo ao departamento de Recursos Humanos',
    ],
    whenNeeded: [
      'Toda empresa com empregados regidos pela CLT enquadrada nas exigências da NR-07',
      'Sempre que houver atualização do PGR ou inclusão de novos cargos e riscos',
    ],
    faqs: [
      {
        question: 'Quem elabora o PCMSO?',
        answer:
          'O PCMSO é elaborado e coordenado por médico do trabalho, com base nas exposições ocupacionais descritas no PGR da empresa.',
      },
      {
        question: 'O PCMSO define quais exames cada funcionário precisa fazer?',
        answer:
          'Sim. O programa especifica os exames admissionais, periódicos, de retorno, de mudança de riscos e demissionais adequados a cada função.',
      },
    ],
    imagePath: CELI_ASSETS.servicePcmso,
    imageAlt: 'Médica do trabalho coordenando prontuários e planejamento clínico do PCMSO',
  },
  ltcat: {
    slug: 'ltcat',
    route: '/servicos/ltcat',
    seoTitle: 'LTCAT — Laudo Técnico das Condições Ambientais do Trabalho | Celimedicina',
    seoDescription:
      'Elaboração do LTCAT para empresas com rigor técnico previdenciário, base para PPP e evento S-2240 do eSocial. Solicite orçamento na Celimedicina.',
    title: 'LTCAT — Laudo Técnico das Condições Ambientais do Trabalho',
    subtitle: 'Documento técnico previdenciário indispensável para caracterização de agentes nocivos.',
    normativeReference: 'Legislação Previdenciária (INSS) e eSocial S-2240',
    overview:
      'O LTCAT tem finalidade previdenciária e documenta se há exposição dos trabalhadores a agentes nocivos químicos, físicos, biológicos ou associação de agentes que possam ensejar aposentadoria especial, além de subsidiar o preenchimento do PPP e do evento S-2240 no eSocial.',
    highlights: [
      'Avaliação ambiental qualitativa e quantitativa nos postos de trabalho',
      'Análise da eficácia dos Equipamentos de Proteção Coletiva (EPC) e Individual (EPI)',
      'Conclusão técnica clara por função para enquadramento previdenciário',
      'Base estruturada para emissão do PPP e transmissão do evento S-2240',
    ],
    companyBenefits: [
      'Segurança documental para preenchimento do PPP e rotinas previdenciárias',
      'Alinhamento preciso entre engenharia de segurança, RH e contabilidade',
      'Prevenção de divergências nas informações enviadas ao eSocial',
    ],
    whenNeeded: [
      'Empresas que necessitam comprovar condições ambientais para fins previdenciários e eSocial',
      'Alterações de ambiente, maquinário, layout ou implantação de novos controles de proteção',
    ],
    faqs: [
      {
        question: 'PGR substitui o LTCAT?',
        answer:
          'Não. O PGR possui foco trabalhista de prevenção (NR-01), enquanto o LTCAT tem finalidade previdenciária para caracterização de agentes nocivos e embasamento do PPP e S-2240.',
      },
    ],
    imagePath: CELI_ASSETS.serviceLtcat,
    imageAlt: 'Especialista em segurança do trabalho realizando medição ambiental quantitativa para LTCAT',
  },
  aso: {
    slug: 'aso',
    route: '/servicos/aso',
    seoTitle: 'ASO — Atestado de Saúde Ocupacional para Empresas | Celimedicina',
    seoDescription:
      'Emissão organizada de ASO (Atestado de Saúde Ocupacional) para admissão, periódico, demissional e retorno ao trabalho com a Celimedicina.',
    title: 'ASO — Atestado de Saúde Ocupacional',
    subtitle: 'Documentação médica precisa para atestar aptidão laboral em todas as fases do vínculo.',
    normativeReference: 'Norma Regulamentadora nº 07 (NR-07) e eSocial S-2220',
    overview:
      'O Atestado de Saúde Ocupacional (ASO) é o documento emitido pelo médico após a avaliação clínica ocupacional, registrando a aptidão ou inaptidão do colaborador para a função específica e listando os exames realizados conforme o PCMSO.',
    highlights: [
      'Emissão padronizada com identificação completa da empresa, função e riscos',
      'Registro claro da data dos exames clínicos e complementares realizados',
      'Conformidade com os dados exigidos para o evento S-2220 do eSocial',
      'Fluxo ágil para entrega de vias ao colaborador e ao departamento pessoal',
    ],
    companyBenefits: [
      'Agilidade nos processos de contratação e desligamento do RH',
      'Padronização documental sem rasuras ou informações incompletas',
      'Integração direta com o controle de vencimentos do PCMSO',
    ],
    whenNeeded: [
      'Admissões, avaliações periódicas, retorno ao trabalho, mudança de riscos e demissões',
    ],
    faqs: [
      {
        question: 'O ASO precisa ser enviado ao eSocial?',
        answer:
          'Sim. As informações de monitoramento da saúde do trabalhador constantes no ASO alimentam o evento S-2220 do eSocial dentro dos prazos legais.',
      },
    ],
    imagePath: CELI_ASSETS.medicalConsultation,
    imageAlt: 'Atendimento médico ocupacional para avaliação clínica e emissão de ASO',
  },
  'exames-ocupacionais': {
    slug: 'exames-ocupacionais',
    route: '/servicos/exames-ocupacionais',
    seoTitle: 'Exames Ocupacionais para Empresas | Admissional, Periódico e Demissional | Celimedicina',
    seoDescription:
      'Realização e gestão de exames admissionais, periódicos, demissionais, de retorno ao trabalho e mudança de riscos com a Celimedicina.',
    title: 'Exames Ocupacionais Corporativos',
    subtitle:
      'Admissional, periódico, demissional, retorno ao trabalho e mudança de riscos ocupacionais.',
    normativeReference: 'Norma Regulamentadora nº 07 (NR-07)',
    overview:
      'Organizamos todas as modalidades de avaliações clínicas e exames complementares previstas na legislação trabalhista, garantindo fluidez para o setor de Recursos Humanos e controle rigoroso dos vencimentos.',
    highlights: [
      'Exames admissionais: realizados antes do início das atividades do colaborador',
      'Exames periódicos: controle programado conforme faixa etária e riscos do PCMSO',
      'Exames demissionais: avaliação médica obrigatória no desligamento',
      'Retorno ao trabalho: obrigatório após afastamentos iguais ou superiores a 30 dias',
      'Mudança de riscos ocupacionais: avaliação prévia à alteração de função ou exposição',
    ],
    companyBenefits: [
      'Centralização das cinco modalidades de exames em um único parceiro',
      'Apoio ao RH no controle de prazos e agendamento dos colaboradores',
      'Padronização para envio das informações ao evento S-2220 do eSocial',
    ],
    whenNeeded: [
      'Em todas as movimentações de admissão, acompanhamento periódico, retorno, mudança de risco e rescisão',
    ],
    faqs: [
      {
        question: 'Qual a diferença entre mudança de função e mudança de riscos ocupacionais?',
        answer:
          'A legislação exige o exame sempre que a alteração de atividade, posto ou setor expuser o trabalhador a novos riscos ocupacionais distintos dos anteriores.',
      },
    ],
    imagePath: CELI_ASSETS.clinicAudiometria,
    imageAlt: 'Sala de audiometria e estrutura clínica da Celimedicina para exames ocupacionais',
  },
  'gestao-sst': {
    slug: 'gestao-sst',
    route: '/servicos/gestao-sst',
    seoTitle: 'Gestão de SST para Empresas | Celimedicina',
    seoDescription:
      'Gestão contínua de Saúde e Segurança do Trabalho para empresas: controle de vencimentos, documentos, programas e apoio ao RH e contabilidade.',
    title: 'Gestão de SST para Empresas',
    subtitle: 'Organização contínua de documentos, prazos, exames e ações preventivas.',
    normativeReference: 'Normas Regulamentadoras do MTE',
    overview:
      'Mais do que emitir documentos isolados, a Gestão de SST da Celimedicina acompanha a rotina da empresa ao longo do ano, evitando o vencimento de exames periódicos, mantendo PGR e PCMSO atualizados e facilitando a comunicação entre RH, gestores e contabilidade.',
    highlights: [
      'Controle centralizado da vigência de PGR, PCMSO, LTCAT e laudos',
      'Monitoramento de vencimentos de exames periódicos por colaborador',
      'Canal de suporte técnico direto para RH e escritórios contábeis',
      'Revisão técnica quando ocorrem admissões em novas funções ou mudanças de setor',
    ],
    companyBenefits: [
      'Menos sobrecarga operacional para o departamento de Recursos Humanos',
      'Histórico documental organizado e acessível sempre que a empresa precisar',
      'Prevenção proativa alinhada ao crescimento da equipe',
    ],
    whenNeeded: [
      'Empresas que buscam continuidade e organização mensal em SST, em vez de contratações pontuais desconexas',
    ],
    faqs: [
      {
        question: 'Pequenas e médias empresas também podem contratar gestão contínua?',
        answer:
          'Sim. A gestão é dimensionada proporcionalmente ao número de colaboradores e ao grau de risco da atividade.',
      },
    ],
    imagePath: CELI_ASSETS.serviceGestaoSst,
    imageAlt: 'Reunião de gestão contínua de SST entre consultoria técnica e recursos humanos',
  },
  esocial: {
    slug: 'esocial',
    route: '/servicos/esocial',
    seoTitle: 'eSocial SST (S-2210, S-2220 e S-2240) | Celimedicina',
    seoDescription:
      'Suporte técnico e gestão de eventos de SST no eSocial (S-2210, S-2220 e S-2240) com consistência documental junto à contabilidade.',
    title: 'Gestão de SST no eSocial',
    subtitle: 'Consistência técnica para os eventos S-2210, S-2220 e S-2240.',
    normativeReference: 'Leiaute Oficial do eSocial — Eventos de SST',
    overview:
      'O envio das informações de Saúde e Segurança do Trabalho ao eSocial exige coerência absoluta entre os programas da empresa (PGR, PCMSO e LTCAT), os ASOs emitidos e os dados transmitidos pelo sistema contábil ou de SST.',
    highlights: [
      'Evento S-2210: orientações e suporte técnico para Comunicação de Acidente de Trabalho (CAT)',
      'Evento S-2220: consolidação das informações de Monitoramento da Saúde do Trabalhador (ASOs)',
      'Evento S-2240: mapeamento das condições ambientais de trabalho e agentes nocivos (tabela 24)',
      'Alinhamento direto entre equipe técnica de SST, RH e escritório de contabilidade',
    ],
    companyBenefits: [
      'Redução de inconsistências de preenchimento entre LTCAT, PGR e ASOs',
      'Tranquilidade operacional para contadores e departamentos pessoais',
      'Acompanhamento estruturado dos prazos mensais de envio',
    ],
    whenNeeded: [
      'Todas as empresas obrigadas ao envio dos eventos de SST no eSocial',
    ],
    faqs: [
      {
        question: 'Quais documentos fundamentam o evento S-2240?',
        answer:
          'O evento S-2240 utiliza como referência as condições ambientais documentadas no LTCAT e no levantamento técnico da empresa.',
      },
    ],
    imagePath: CELI_ASSETS.serviceEsocial,
    imageAlt: 'Analista acompanhando indicadores e registros digitais dos eventos de SST no eSocial',
  },
  'laudos-tecnicos': {
    slug: 'laudos-tecnicos',
    route: '/servicos/laudos-tecnicos',
    seoTitle: 'Laudos Técnicos de Insalubridade e Periculosidade | Celimedicina',
    seoDescription:
      'Elaboração de laudos técnicos de insalubridade (NR-15) e periculosidade (NR-16) para empresas com medições objetivas e rigor técnico.',
    title: 'Laudos Técnicos de SST',
    subtitle: 'Avaliação técnica de insalubridade (NR-15), periculosidade (NR-16) e condições ambientais.',
    normativeReference: 'NR-15 (Insalubridade) e NR-16 (Periculosidade)',
    overview:
      'Os laudos técnicos avaliam de forma objetiva e fundamentada as condições de exposição nos postos de trabalho, fornecendo respaldo técnico à empresa para definição de enquadramentos trabalhistas, implantação de controles e adoção de medidas corretivas.',
    highlights: [
      'Laudo Técnico de Insalubridade com avaliação qualitativa e quantitativa (NR-15)',
      'Laudo Técnico de Periculosidade para atividades com inflamáveis, explosivos ou energia elétrica (NR-16)',
      'Recomendações práticas para neutralização ou eliminação de exposições',
    ],
    companyBenefits: [
      'Clareza técnica para decisões de folha de pagamento e gestão de riscos',
      'Documentação elaborada por profissionais habilitados em Segurança do Trabalho',
    ],
    whenNeeded: [
      'Atividades operacionais com suspeita ou necessidade de verificação formal de insalubridade ou periculosidade',
    ],
    faqs: [
      {
        question: 'Qual a diferença entre LTCAT e Laudo de Insalubridade/Periculosidade?',
        answer:
          'O LTCAT atende à legislação previdenciária (INSS), enquanto os laudos das NR-15 e NR-16 têm natureza trabalhista para verificação de adicionais.',
      },
    ],
    imagePath: CELI_ASSETS.serviceLaudosTecnicos,
    imageAlt: 'Engenheira de segurança realizando inspeção técnica em maquinário para laudos de insalubridade e periculosidade',
  },
  'consultoria-sst': {
    slug: 'consultoria-sst',
    route: '/servicos/consultoria-sst',
    seoTitle: 'Consultoria em Segurança do Trabalho para Empresas | Celimedicina',
    seoDescription:
      'Consultoria especializada em Segurança do Trabalho para empresas: adequação a Normas Regulamentadoras, prevenção de riscos e suporte ao RH.',
    title: 'Consultoria em Segurança do Trabalho',
    subtitle: 'Suporte técnico próximo para adequação às Normas Regulamentadoras e prevenção operacional.',
    normativeReference: 'Normas Regulamentadoras (NRs) do Trabalho',
    overview:
      'Nossa consultoria apoia empresários e gestores na leitura prática das exigências de Segurança do Trabalho, auxiliando na priorização de melhorias, implantação de medidas preventivas e organização contínua dos processos internos.',
    highlights: [
      'Diagnóstico técnico da situação documental e operacional de SST da empresa',
      'Apoio na implementação do plano de ação do PGR junto às lideranças',
      'Orientação técnica sobre EPIs, EPCs, sinalização e rotinas preventivas',
      'Suporte técnico para demandas de RH, contabilidade e auditorias de clientes',
    ],
    companyBenefits: [
      'Tradução das exigências normativas em ações práticas e executáveis',
      'Proximidade técnica para responder dúvidas do dia a dia operacional',
    ],
    whenNeeded: [
      'Empresas em expansão, reestruturação de processos ou busca por maior maturidade em prevenção',
    ],
    faqs: [
      {
        question: 'A consultoria atende empresas que já possuem técnico ou equipe interna?',
        answer:
          'Sim. Atuamos tanto como suporte completo para empresas sem equipe interna quanto em parceria complementar com o SESMT ou RH existente.',
      },
    ],
    imagePath: CELI_ASSETS.clinicConsultorio,
    imageAlt: 'Sala de atendimento técnico e consultoria em Segurança do Trabalho da Celimedicina',
  },
};

export const CELI_ARTICLES: CeliArticle[] = [
  {
    id: 'celi-art-1',
    slug: 'integracao-pgr-pcmso-esocial-para-rh',
    category: 'Programas Legais',
    title: 'Como integrar PGR, PCMSO e eSocial sem retrabalho no RH',
    excerpt:
      'Entenda por que a coerência entre o levantamento de riscos, os exames ocupacionais e os eventos S-2220 e S-2240 evita divergências cadastrais.',
    readTime: '5 min de leitura',
    publishedAt: 'Novembro 2026',
    sections: [
      {
        heading: '1. A sequência técnica correta',
        body: 'Tudo começa no mapeamento real das atividades e riscos no PGR. A partir dele, o médico do trabalho define no PCMSO quais exames são clinicamente necessários para cada cargo. Quando esses dois documentos dialogam desde a origem, o ASO e os eventos do eSocial refletem a mesma base técnica.',
      },
      {
        heading: '2. O papel do RH e da contabilidade',
        body: 'Manter a lista de cargos e setores atualizada antes de cada admissão ou mudança de função garante que o colaborador realize os exames corretos e que a contabilidade transmita os eventos dentro do prazo legal.',
      },
    ],
  },
  {
    id: 'celi-art-2',
    slug: 'eventos-esocial-sst-s2210-s2220-s2240',
    category: 'eSocial SST',
    title: 'Guia objetivo dos eventos S-2210, S-2220 e S-2240 no eSocial',
    excerpt:
      'O que cada evento representa, quais documentos sustentam o preenchimento e como alinhar a clínica ocupacional ao departamento pessoal.',
    readTime: '4 min de leitura',
    publishedAt: 'Outubro 2026',
    sections: [
      {
        heading: '1. O que compõe os três eventos de SST',
        body: 'O S-2210 registra a Comunicação de Acidente de Trabalho (CAT); o S-2220 consolida os exames médicos ocupacionais registrados no ASO; e o S-2240 informa a exposição do trabalhador a agentes nocivos previstos na legislação previdenciária.',
      },
      {
        heading: '2. Organização prévia evita correções retroativas',
        body: 'Antes de contratar um novo colaborador ou alterar o ambiente de trabalho, a comunicação prévia com a equipe de SST assegura que a documentação suporte os envios mensais com segurança.',
      },
    ],
  },
  {
    id: 'celi-art-3',
    slug: 'cinco-tipos-de-exames-ocupacionais-obrigatorios',
    category: 'Exames Ocupacionais',
    title: 'Os 5 exames ocupacionais da NR-07 e quando cada um deve ser realizado',
    excerpt:
      'Admissional, periódico, retorno ao trabalho, mudança de riscos e demissional: prazos e cuidados essenciais para gestores.',
    readTime: '4 min de leitura',
    publishedAt: 'Setembro 2026',
    sections: [
      {
        heading: '1. Prazos e gatilhos no ciclo do colaborador',
        body: 'O exame admissional deve ocorrer antes de o trabalhador assumir suas atividades. Já o exame de retorno ao trabalho é obrigatório antes da retomada após afastamento igual ou superior a 30 dias por motivo de doença ou acidente.',
      },
      {
        heading: '2. Controle preventivo de periódicos',
        body: 'Um cronograma organizado de exames periódicos evita gargalos no departamento pessoal e assegura que o acompanhamento clínico previsto no PCMSO aconteça de forma contínua.',
      },
    ],
  },
  {
    id: 'celi-art-4',
    slug: 'riscos-psicossociais-e-atualizacao-nr01',
    category: 'Gestão para RH',
    title: 'Gestão de SST em empresas administrativas e a atenção aos riscos ergonômicos e psicossociais',
    excerpt:
      'Por que escritórios e empresas de serviços também precisam de PGR, PCMSO e acompanhamento próximo da saúde ocupacional.',
    readTime: '5 min de leitura',
    publishedAt: 'Outubro 2026',
    sections: [
      {
        heading: '1. SST vai além do ambiente industrial',
        body: 'Empresas administrativas, comércios e escritórios enfrentam desafios ligados à ergonomia do posto de trabalho, sobrecarga visual e fatores organizacionais. A NR-01 exige gerenciamento estruturado independentemente do segmento.',
      },
      {
        heading: '2. Benefícios para retenção e produtividade',
        body: 'Ambientes organizados, com mobiliário adequado e acompanhamento médico preventivo, contribuem para menos afastamentos e maior previsibilidade para a gestão de pessoas.',
      },
    ],
  },
];

export const ROUTE_META_MAP: Record<
  CeliRoutePath,
  { title: string; description: string }
> = {
  '/': {
    title: 'Celimedicina — Gestão de SST para Empresas',
    description:
      'Soluções completas em Medicina Ocupacional e Segurança do Trabalho para empresas: PGR, PCMSO, LTCAT, ASO, exames ocupacionais e eSocial SST.',
  },
  '/sobre': {
    title: 'Sobre a Celimedicina — Medicina Ocupacional e Segurança do Trabalho',
    description:
      'Conheça a Celimedicina: compromisso técnico com a saúde, segurança do trabalho e desenvolvimento das empresas.',
  },
  '/servicos': {
    title: 'Soluções de SST e Medicina Ocupacional | Celimedicina',
    description:
      'Todas as soluções de SST em um só lugar: PGR, PCMSO, LTCAT, ASO, exames ocupacionais, gestão de eSocial, laudos técnicos e consultoria.',
  },
  '/servicos/pgr': {
    title: CELI_SERVICE_DETAIL_PAGES.pgr.seoTitle,
    description: CELI_SERVICE_DETAIL_PAGES.pgr.seoDescription,
  },
  '/servicos/pcmso': {
    title: CELI_SERVICE_DETAIL_PAGES.pcmso.seoTitle,
    description: CELI_SERVICE_DETAIL_PAGES.pcmso.seoDescription,
  },
  '/servicos/ltcat': {
    title: CELI_SERVICE_DETAIL_PAGES.ltcat.seoTitle,
    description: CELI_SERVICE_DETAIL_PAGES.ltcat.seoDescription,
  },
  '/servicos/aso': {
    title: CELI_SERVICE_DETAIL_PAGES.aso.seoTitle,
    description: CELI_SERVICE_DETAIL_PAGES.aso.seoDescription,
  },
  '/servicos/exames-ocupacionais': {
    title: CELI_SERVICE_DETAIL_PAGES['exames-ocupacionais'].seoTitle,
    description: CELI_SERVICE_DETAIL_PAGES['exames-ocupacionais'].seoDescription,
  },
  '/servicos/gestao-sst': {
    title: CELI_SERVICE_DETAIL_PAGES['gestao-sst'].seoTitle,
    description: CELI_SERVICE_DETAIL_PAGES['gestao-sst'].seoDescription,
  },
  '/servicos/esocial': {
    title: CELI_SERVICE_DETAIL_PAGES.esocial.seoTitle,
    description: CELI_SERVICE_DETAIL_PAGES.esocial.seoDescription,
  },
  '/servicos/laudos-tecnicos': {
    title: CELI_SERVICE_DETAIL_PAGES['laudos-tecnicos'].seoTitle,
    description: CELI_SERVICE_DETAIL_PAGES['laudos-tecnicos'].seoDescription,
  },
  '/servicos/consultoria-sst': {
    title: CELI_SERVICE_DETAIL_PAGES['consultoria-sst'].seoTitle,
    description: CELI_SERVICE_DETAIL_PAGES['consultoria-sst'].seoDescription,
  },
  '/solucoes-empresas': {
    title: 'Soluções Empresariais em SST por Segmento | Celimedicina',
    description:
      'Atendimento personalizado em Medicina Ocupacional e Segurança do Trabalho para indústrias, construção civil, comércio, transportadoras e PMEs.',
  },
  '/conteudos': {
    title: 'Conteúdos Técnicos sobre SST, PGR, PCMSO e eSocial | Celimedicina',
    description:
      'Artigos e guias práticos para empresários, gestores de RH e contadores sobre Medicina Ocupacional, Segurança do Trabalho e eSocial.',
  },
  '/solicitar-orcamento': {
    title: 'Solicitar Orçamento de SST e Medicina Ocupacional | Celimedicina',
    description:
      'Solicite uma proposta comercial personalizada para PGR, PCMSO, LTCAT, exames ocupacionais e gestão de SST da sua empresa.',
  },
  '/contato': {
    title: 'Contato Comercial | Celimedicina',
    description:
      'Entre em contato com a equipe da Celimedicina para estruturar as soluções de SST da sua empresa.',
  },
  '/privacidade': {
    title: 'Política de Privacidade e LGPD | Celimedicina',
    description:
      'Diretrizes de proteção de dados e conformidade com a LGPD aplicadas aos canais digitais da Celimedicina.',
  },
};

export const INITIAL_DEMO_QUOTES: QuoteRequest[] = [
  {
    id: 'quote-demo-1',
    protocol: 'CELI-2026-101',
    name: 'Solicitante Corporativo (Demo)',
    company: 'Empresa Exemplo Industrial Ltda. (Demo)',
    phone: '(00) 00000-0000',
    email: 'rh.demo@empresaexemplo.com.br',
    employeeRange: '51 a 200 colaboradores',
    service: 'PGR + PCMSO + Exames Ocupacionais',
    message:
      '[Registro demonstrativo] Solicitação de orçamento para renovação anual de PGR/PCMSO e organização dos exames periódicos.',
    status: 'Proposta enviada',
    createdAt: '2026-11-25T11:20:00Z',
    isDemo: true,
  },
];
