import {
  ArticleItem,
  AuditLogEntry,
  PrivateDocument,
  ServiceDetail,
  ServiceRequest,
} from '../types/medpericia';

export const ASSETS = {
  heroOffice: '/src/assets/images/hero_medpericia_office_1795782917181.jpg',
  judicialService: '/src/assets/images/service_judicial_pericia_1795782917170.jpg',
  occupationalClinic: '/src/assets/images/service_workplace_ergonomics_1795782917565.jpg',
  institutionalFacility: '/src/assets/images/about_institutional_team_1795782917392.jpg',
};

export const SERVICES_CATALOG: ServiceDetail[] = [
  {
    slug: 'judicial',
    indexLabel: '01.',
    title: 'Perícia Médica Judicial',
    shortTitle: 'Perícia Judicial',
    seoKeyword: 'Perícia médica judicial e perito médico judicial',
    summary:
      'Avaliações médicas destinadas a processos judiciais cíveis, de família e securitários, com elaboração de laudos técnicos fundamentados.',
    heroDescription:
      'Atuação técnica em demandas judiciais que exigem esclarecimento médico imparcial, correlação clínica rigorosa e respostas objetivas aos quesitos do juízo e das partes.',
    targetAudiences: ['Advogado', 'Escritório de advocacia', 'Pessoa física', 'Seguradora'],
    deliverables: [
      'Exame clínico pericial presencial ou documental conforme determinação judicial',
      'Análise cronológica completa de prontuários, laudos e exames de imagem',
      'Elaboração de laudo técnico estruturado com fundamentação científica',
      'Respostas objetivas e fundamentadas aos quesitos principais e complementares',
    ],
    requiredDocuments: [
      'Petição inicial, contestação ou despacho de nomeação/designação',
      'Quesitos formulados pelo juízo e pelas partes',
      'Prontuários hospitalares e ambulatoriais completos',
      'Exames laboratoriais e de imagem com respectivos laudos',
    ],
    methodologySteps: [
      'Triagem processual e conferência dos prazos legais',
      'Estudo documental e levantamento de literatura médica pertinente',
      'Realização da avaliação clínica ou análise indireta',
      'Redação, revisão técnica e entrega segura do documento',
    ],
    imagePath: ASSETS.judicialService,
    imageAlt: 'Médica especialista analisando exames de imagem e prontuários clínicos em consultório',
  },
  {
    slug: 'assistencia-tecnica',
    indexLabel: '02.',
    title: 'Assistência Técnica Médica',
    shortTitle: 'Assistência Técnica',
    seoKeyword: 'Assistente técnico médico em processos judiciais',
    summary:
      'Atuação estratégica como assistente técnico em processos judiciais, incluindo formulação de quesitos, acompanhamento pericial e pareceres.',
    heroDescription:
      'Suporte médico-legal contínuo para advogados, escritórios jurídicos e departamentos contenciosos em todas as fases da prova pericial.',
    targetAudiences: ['Advogado', 'Escritório de advocacia', 'Empresa', 'Seguradora'],
    deliverables: [
      'Análise de viabilidade técnica pré-processual ou incidental',
      'Formulação de quesitos técnicos estratégicos e direcionados ao caso',
      'Acompanhamento presencial ou remoto do ato pericial oficial',
      'Elaboração de parecer técnico divergente ou convergente (impugnação fundamentada)',
    ],
    requiredDocuments: [
      'Cópia integral dos autos ou peças técnicas relevantes',
      'Laudo do perito oficial (quando já disponibilizado nos autos)',
      'Histórico clínico, receitas, atestados e exames complementares',
      'Prazo processual para manifestação e protocolo',
    ],
    methodologySteps: [
      'Estudo dos autos e identificação dos pontos médicos controvertidos',
      'Elaboração de quesitos técnicos para instrução do processo',
      'Acompanhamento da diligência pericial dentro das normas do CFM',
      'Emissão de parecer técnico circunstanciado para embasar a peça jurídica',
    ],
    imagePath: ASSETS.heroOffice,
    imageAlt: 'Ambiente técnico de consultoria médico-legal com pastas estruturadas e iluminação natural',
  },
  {
    slug: 'trabalhista',
    indexLabel: '03.',
    title: 'Perícia Médica Trabalhista',
    shortTitle: 'Perícia Trabalhista',
    seoKeyword: 'Perícia médica trabalhista e nexo causal ocupacional',
    summary:
      'Avaliação técnica de capacidade laboral, nexo causal ou concausal, doenças ocupacionais e condições relacionadas ao ambiente de trabalho.',
    heroDescription:
      'Análise aprofundada da relação entre o quadro clínico apresentado e as atividades laborais desempenhadas, considerando ergonomia, exposição e histórico ocupacional.',
    targetAudiences: ['Empresa', 'Escritório de advocacia', 'Advogado', 'Pessoa física'],
    deliverables: [
      'Investigação técnica de nexo causal e concausal em LER/DORT, coluna e saúde mental',
      'Análise comparativa de PCMSO, PGR, PPRA, ASOs e histórico ocupacional',
      'Avaliação funcional de redução da capacidade laborativa',
      'Parecer técnico para contestação ou instrução de reclamações trabalhistas',
    ],
    requiredDocuments: [
      'ASOs (admissional, periódicos e demissional) e PPP',
      'PCMSO, PGR/PPRA e registros ergonômicos do posto de trabalho',
      'CAT (Comunicação de Acidente de Trabalho) e afastamentos previdenciários',
      'Exames clínicos, ressonâncias, eletroneuromiografias e relatórios médicos',
    ],
    methodologySteps: [
      'Levantamento da história ocupacional e descrição real das tarefas',
      'Correlação clínico-ocupacional com análise dos fatores de risco',
      'Acompanhamento de perícia médica ou vistoria do posto de trabalho',
      'Emissão de parecer conclusivo sobre capacidade e nexo técnico',
    ],
    imagePath: ASSETS.occupationalClinic,
    imageAlt: 'Consultório de avaliação clínica ocupacional com modelo anatômico de coluna vertebral',
  },
  {
    slug: 'previdenciaria',
    indexLabel: '04.',
    title: 'Perícia Previdenciária',
    shortTitle: 'Perícia Previdenciária',
    seoKeyword: 'Perícia médica previdenciária e avaliação de incapacidade',
    summary:
      'Avaliação técnica relacionada à capacidade laboral, início da incapacidade (DII), limitações funcionais e questões médico-previdenciárias.',
    heroDescription:
      'Documentação clínica e pareceres fundamentados para demandas envolvendo auxílio por incapacidade temporária, aposentadoria por incapacidade permanente, BPC/LOAS e auxílio-acidente.',
    targetAudiences: ['Advogado', 'Escritório de advocacia', 'Pessoa física'],
    deliverables: [
      'Avaliação detalhada da Data de Início da Doença (DID) e Data de Início da Incapacidade (DII)',
      'Mensuração objetiva das limitações funcionais frente à atividade habitual',
      'Parecer técnico para instrução de ações previdenciárias ou recursos administrativos',
      'Formulação de quesitos específicos para perícias no JEF e Varas Federais',
    ],
    requiredDocuments: [
      'Histórico de indeferimentos ou laudos administrativos anteriores (INSS)',
      'CNIS resumido e descrição da atividade profissional habitual',
      'Relatórios médicos assistenciais com CID e evolução temporal',
      'Exames complementares ordenados cronologicamente',
    ],
    methodologySteps: [
      'Reconstrução da linha do tempo clínica e laboral',
      'Definição técnica da relação entre patologia e incapacidade funcional',
      'Elaboração de quesitos previdenciários ou parecer médico-legal',
      'Suporte técnico após a juntada do laudo judicial federal',
    ],
    imagePath: ASSETS.judicialService,
    imageAlt: 'Análise clínica detalhada de exames para perícia médica previdenciária',
  },
  {
    slug: 'pareceres',
    indexLabel: '05.',
    title: 'Pareceres e Laudos Médicos',
    shortTitle: 'Pareceres e Laudos',
    seoKeyword: 'Parecer técnico médico e revisão de prontuários',
    summary:
      'Análise minuciosa de prontuários, documentos clínicos, cobertura assistencial e elaboração de pareceres técnicos independentes.',
    heroDescription:
      'Revisão documental médico-científica voltada a seguradoras, operadoras, escritórios e pessoas físicas que necessitam de opinião técnica escrita e referenciada.',
    targetAudiences: ['Seguradora', 'Empresa', 'Escritório de advocacia', 'Advogado', 'Pessoa física'],
    deliverables: [
      'Auditoria e revisão técnica de prontuários hospitalares e cirúrgicos',
      'Parecer de viabilidade médica em ações de responsabilidade civil médica',
      'Avaliação técnica de sinistros de seguro de vida, invalidez e DPVAT/DPVAT-equivalentes',
      'Notas técnicas embasadas em diretrizes médicas e evidências científicas',
    ],
    requiredDocuments: [
      'Prontuário médico integral (evoluções, prescrições, folhas de sala e enfermagem)',
      'Sumário de alta, relatórios de intercorrências e termos de consentimento',
      'Apólice ou contrato securitário (quando aplicável)',
      'Dúvida técnica específica a ser respondida no parecer',
    ],
    methodologySteps: [
      'Organização e indexação cronológica dos registros clínicos',
      'Confronto dos fatos documentados com protocolos e diretrizes vigentes',
      'Redação técnica clara, acessível ao operador do Direito e ao gestor',
      'Revisão final de conformidade ética e sigilo documental',
    ],
    imagePath: ASSETS.institutionalFacility,
    imageAlt: 'Estrutura institucional moderna da clínica especializada em pareceres médicos',
  },
];

export const DIFFERENTIALS = [
  {
    index: '01',
    title: 'Rigor técnico e científico',
    description:
      'Laudos e pareceres redigidos com base em literatura médica atualizada, diretrizes clínicas e análise objetiva dos documentos.',
  },
  {
    index: '02',
    title: 'Atendimento individualizado',
    description:
      'Cada solicitação passa por triagem específica conforme o perfil do solicitante, complexidade clínica e urgência processual.',
  },
  {
    index: '03',
    title: 'Imparcialidade profissional',
    description:
      'Compromisso ético absoluto com a verdade técnica dos fatos médicos, observando integralmente as resoluções do CFM.',
  },
  {
    index: '04',
    title: 'Fundamentação médico-legal',
    description:
      'Ponte clara entre a semiologia médica e os conceitos jurídicos de nexo causal, incapacidade e dano corporal.',
  },
  {
    index: '05',
    title: 'Confidencialidade das informações',
    description:
      'Fluxo documental protegido conforme a LGPD, com controle restrito de acesso para dados pessoais sensíveis de saúde.',
  },
  {
    index: '06',
    title: 'Comunicação objetiva',
    description:
      'Linguagem precisa e alinhada aos prazos de advogados, departamentos jurídicos, empresas e seguradoras.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Solicitação',
    description:
      'O solicitante preenche o formulário inteligente informando o tipo de perícia, perfil e síntese da necessidade.',
  },
  {
    step: '02',
    title: 'Análise inicial',
    description:
      'A equipe realiza a triagem técnica, avalia a natureza da demanda, prazos e define os documentos necessários.',
  },
  {
    step: '03',
    title: 'Proposta',
    description:
      'Apresentação formal do escopo técnico de atuação, prazos estimados de entrega e proposta de honorários.',
  },
  {
    step: '04',
    title: 'Contratação',
    description:
      'Aprovação da proposta diretamente pelo portal ou canal formal, com assinatura de termo e abertura do cofre documental.',
  },
  {
    step: '05',
    title: 'Execução',
    description:
      'Realização da perícia presencial ou remota, acompanhamento do ato e entrega do parecer ou laudo técnico fundamentado.',
  },
];

export const ARTICLES_CATALOG: ArticleItem[] = [
  {
    id: 'art-1',
    slug: 'papel-assistente-tecnico-medico-processo-judicial',
    category: 'Direito & Medicina',
    title: 'O papel estratégico do assistente técnico médico nos termos do CPC',
    excerpt:
      'Como a atuação antecipada na formulação de quesitos e no acompanhamento do ato pericial fortalece a clareza probatória para advogados e escritórios.',
    readTime: '5 min de leitura',
    publishedAt: 'Outubro 2026',
    authorLabel: 'Corpo Técnico Celimed Perícias Médicas',
    keywords: ['Assistente técnico médico', 'CPC', 'Quesitos médicos', 'Prova pericial'],
    sections: [
      {
        heading: '1. Da viabilidade técnica à formulação de quesitos',
        body: 'A prova pericial médica frequentemente define o desfecho de ações indenizatórias, trabalhistas e previdenciárias. Quando o assistente técnico é consultado ainda na fase de instrução inicial, torna-se possível mapear lacunas documentais no prontuário e formular quesitos objetivos que direcionam o exame pericial oficial para os fatos clinicamente relevantes.',
      },
      {
        heading: '2. Acompanhamento presencial ou remoto e parecer técnico',
        body: 'Nos termos do Código de Processo Civil, as partes têm direito à indicação de assistente técnico para acompanhar as diligências do perito do juízo. Após a juntada do laudo oficial, o parecer técnico fundamentado analisa eventuais omissões metodológicas, divergências entre exames complementares e conclusão, garantindo manifestação técnica precisa dentro do prazo legal.',
      },
    ],
  },
  {
    id: 'art-2',
    slug: 'nexo-causal-e-concausal-pericia-trabalhista',
    category: 'Trabalhista',
    title: 'Critérios técnicos para avaliação de nexo causal e concausal em perícias trabalhistas',
    excerpt:
      'Entenda como prontuários ocupacionais, exames de imagem e análise ergonômica se articulam na caracterização de doenças relacionadas ao trabalho.',
    readTime: '6 min de leitura',
    publishedAt: 'Setembro 2026',
    authorLabel: 'Corpo Técnico Celimed Perícias Médicas',
    keywords: ['Perícia médica trabalhista', 'Nexo causal', 'Concausa', 'Doença ocupacional'],
    sections: [
      {
        heading: '1. Diferenciação entre etiologia degenerativa e risco ocupacional',
        body: 'Grande parte das controvérsias em perícias trabalhistas envolve patologias osteomusculares de origem multifatorial. A avaliação médico-legal exige correlação entre a história clínica prévia, os achados de imagem evolutivos e a exposição biomecânica real documentada no PGR e na análise ergonômica.',
      },
      {
        heading: '2. Documentação corporativa essencial para a defesa ou instrução',
        body: 'Empresas e escritórios devem reunir ASOs completos, registros de treinamento, mudanças de função, relatórios do PCMSO e eventuais exames admissionais. A organização cronológica desses documentos permite ao perito ou assistente técnico responder com exatidão sobre a existência ou ausência de concausa laboral.',
      },
    ],
  },
  {
    id: 'art-3',
    slug: 'data-inicio-incapacidade-pericia-previdenciaria',
    category: 'Previdenciário',
    title: 'Data de Início da Incapacidade (DII): por que a cronologia clínica é decisiva',
    excerpt:
      'A distinção entre diagnóstico clínico e incapacidade laboral efetiva e como organizar documentos médicos para ações previdenciárias.',
    readTime: '4 min de leitura',
    publishedAt: 'Agosto 2026',
    authorLabel: 'Corpo Técnico Celimed Perícias Médicas',
    keywords: ['Perícia médica previdenciária', 'DII', 'Incapacidade laboral'],
    sections: [
      {
        heading: '1. Doença não equivale automaticamente à incapacidade',
        body: 'No âmbito previdenciário, a análise técnica distingue a Data de Início da Doença (DID) da Data de Início da Incapacidade (DII). Um paciente pode conviver com uma condição crônica controlada por anos antes que um agravamento objetivo comprometa sua capacidade para a função habitual.',
      },
      {
        heading: '2. Organização cronológica de atestados e exames',
        body: 'Relatórios assistenciais datados, evolução ambulatorial contínua e exames seriados fornecem a materialidade clínica necessária para fixação precisa da DII, evitando indeferimentos por falta de comprovação contemporânea ao requerimento administrativo.',
      },
    ],
  },
  {
    id: 'art-4',
    slug: 'lgpd-e-sigilo-medico-documentos-periciais',
    category: 'Compliance LGPD',
    title: 'Proteção de dados sensíveis de saúde e sigilo médico-pericial na era digital',
    excerpt:
      'Diretrizes obrigatórias da LGPD (Art. 11) e resoluções do CFM para guarda, compartilhamento e descarte de prontuários em perícias médicas.',
    readTime: '5 min de leitura',
    publishedAt: 'Novembro 2026',
    authorLabel: 'Comitê de Privacidade Celimed Perícias Médicas',
    keywords: ['LGPD saúde', 'Sigilo médico', 'Parecer técnico médico', 'CFM'],
    sections: [
      {
        heading: '1. Tratamento de dados sensíveis sob a LGPD',
        body: 'Prontuários, laudos e resultados de exames constituem dados pessoais sensíveis nos termos do Art. 5º, II e Art. 11 da Lei Geral de Proteção de Dados. Seu tráfego deve ocorrer exclusivamente em ambiente privado autenticado, com registro de acesso e vedação de armazenamento em repositórios públicos.',
      },
      {
        heading: '2. Links temporários e política de retenção documental',
        body: 'Boas práticas de governança médico-legal incluem acesso controlado por perfil (advogado solicitante, perito responsável e administração), disponibilização de laudos via links temporários e descarte ou anonimização segura ao término do prazo legal de guarda.',
      },
    ],
  },
];

export const INITIAL_DEMO_REQUESTS: ServiceRequest[] = [
  {
    id: 'req-demo-1',
    protocol: 'MP-2026-1042',
    serviceSlug: 'assistencia-tecnica',
    serviceLabel: 'Assistência Técnica Médica',
    profile: 'Escritório de advocacia',
    requesterName: 'Dr. Henrique Vasconcelos (Demo)',
    requesterEmail: 'contato.demo@escritoriomodelo.com.br',
    requesterPhone: '(11) 99999-0101',
    organization: 'Vasconcelos & Associados Advocacia (Demonstrativo)',
    oabOrCnpj: 'OAB/SP 000.000',
    processNumber: '1004829-14.2026.8.26.0100',
    courtOrJurisdiction: '12ª Vara Cível — Foro Central',
    cityState: 'São Paulo / SP',
    modalityPreference: 'Presencial',
    urgency: 'Prazo processual próximo',
    description:
      '[Registro demonstrativo] Necessidade de formulação de quesitos e acompanhamento de perícia médica oficial em ação de responsabilidade civil ortopédica.',
    status: 'Proposta enviada',
    createdAt: '2026-11-22T10:15:00Z',
    updatedAt: '2026-11-24T14:20:00Z',
    lgpdConsentAt: '2026-11-22T10:15:00Z',
    isDemo: true,
    internalNotes: 'Triagem concluída. Prontuário hospitalar e exames de imagem conferidos.',
    proposal: {
      amountBRL: 4200,
      estimatedDays: 10,
      scopeSummary:
        'Análise integral dos autos e exames de imagem, formulação de quesitos estratégicos, acompanhamento presencial da perícia oficial e emissão de parecer técnico.',
      sentAt: '2026-11-24T14:20:00Z',
      clientDecision: 'Pendente',
    },
  },
  {
    id: 'req-demo-2',
    protocol: 'MP-2026-1038',
    serviceSlug: 'trabalhista',
    serviceLabel: 'Perícia Médica Trabalhista',
    profile: 'Empresa',
    requesterName: 'Mariana Alencar (Demo)',
    requesterEmail: 'juridico.demo@industriamodelo.com.br',
    requesterPhone: '(31) 99999-0202',
    organization: 'Metalúrgica Horizonte S.A. (Demonstrativo)',
    oabOrCnpj: '00.000.000/0001-00',
    processNumber: '0010982-55.2026.5.03.0014',
    courtOrJurisdiction: '14ª Vara do Trabalho de Belo Horizonte',
    cityState: 'Belo Horizonte / MG',
    modalityPreference: 'Presencial',
    urgency: 'Padrão',
    description:
      '[Registro demonstrativo] Assistência técnica em reclamação trabalhista alegando nexo concausal em lombalgia crônica. Documentos de PGR, PCMSO e ASOs disponíveis.',
    status: 'Em execução',
    createdAt: '2026-11-15T09:30:00Z',
    updatedAt: '2026-11-25T16:40:00Z',
    lgpdConsentAt: '2026-11-15T09:30:00Z',
    isDemo: true,
    internalNotes: 'Proposta aprovada. Perícia agendada com equipe técnica regional.',
    proposal: {
      amountBRL: 3800,
      estimatedDays: 12,
      scopeSummary:
        'Revisão de ASOs, PCMSO e PGR; formulação de quesitos trabalhistas; acompanhamento do ato pericial e elaboração de parecer técnico divergente/convergente.',
      sentAt: '2026-11-16T11:00:00Z',
      clientDecision: 'Aprovada',
      decidedAt: '2026-11-17T15:10:00Z',
    },
    schedule: {
      date: '2026-12-04',
      time: '14:30',
      modality: 'Presencial',
      locationOrLink: 'Fórum Trabalhista — Sala de Perícias 03, Belo Horizonte/MG',
      expertName: 'Equipe Médica Pericial (Demo)',
      notes: 'Levar via física dos ASOs e exames admissionais para conferência.',
    },
  },
  {
    id: 'req-demo-3',
    protocol: 'MP-2026-1029',
    serviceSlug: 'pareceres',
    serviceLabel: 'Pareceres e Laudos Médicos',
    profile: 'Seguradora',
    requesterName: 'Carlos Eduardo Lima (Demo)',
    requesterEmail: 'sinistros.demo@seguradoramodelo.com.br',
    requesterPhone: '(21) 99999-0303',
    organization: 'Seguradora Atlântica S.A. (Demonstrativo)',
    oabOrCnpj: '00.000.000/0002-00',
    cityState: 'Rio de Janeiro / RJ',
    modalityPreference: 'Remota',
    urgency: 'Padrão',
    description:
      '[Registro demonstrativo] Revisão técnica de prontuário hospitalar e laudos cardiológicos para análise de cobertura de invalidez permanente.',
    status: 'Concluído',
    createdAt: '2026-11-03T13:10:00Z',
    updatedAt: '2026-11-18T17:00:00Z',
    lgpdConsentAt: '2026-11-03T13:10:00Z',
    isDemo: true,
    internalNotes: 'Parecer técnico entregue e disponibilizado no cofre privado.',
    proposal: {
      amountBRL: 2950,
      estimatedDays: 7,
      scopeSummary:
        'Análise documental indireta de prontuário e emissão de parecer técnico fundamentado sobre grau de incapacidade funcional.',
      sentAt: '2026-11-04T10:00:00Z',
      clientDecision: 'Aprovada',
      decidedAt: '2026-11-05T09:20:00Z',
    },
    schedule: {
      date: '2026-11-12',
      time: '10:00',
      modality: 'Remota (Teleperícia)',
      locationOrLink: 'Reunião técnica de alinhamento documental — Sala Criptografada',
      expertName: 'Equipe Médica Pericial (Demo)',
    },
  },
  {
    id: 'req-demo-4',
    protocol: 'MP-2026-1047',
    serviceSlug: 'previdenciaria',
    serviceLabel: 'Perícia Previdenciária',
    profile: 'Advogado',
    requesterName: 'Dra. Beatriz Nogueira (Demo)',
    requesterEmail: 'beatriz.demo@advocaciamodelo.com.br',
    requesterPhone: '(41) 99999-0404',
    oabOrCnpj: 'OAB/PR 00.000',
    processNumber: '5019283-42.2026.4.04.7000',
    courtOrJurisdiction: 'Juizado Especial Federal — Curitiba',
    cityState: 'Curitiba / PR',
    modalityPreference: 'Remota',
    urgency: 'Prazo processual próximo',
    description:
      '[Registro demonstrativo] Solicitação de parecer técnico prévio para fixação de Data de Início da Incapacidade (DII) e quesitação federal.',
    status: 'Em análise',
    createdAt: '2026-11-26T08:45:00Z',
    updatedAt: '2026-11-26T16:10:00Z',
    lgpdConsentAt: '2026-11-26T08:45:00Z',
    isDemo: true,
    internalNotes: 'Aguardando verificação da completude dos exames seriados de 2023–2026.',
  },
];

export const INITIAL_DEMO_DOCUMENTS: PrivateDocument[] = [
  {
    id: 'doc-1',
    requestId: 'req-demo-1',
    fileName: 'Peticao_Inicial_e_Quesitos_Demo.pdf',
    category: 'Quesitos',
    uploadedBy: 'Cliente',
    uploadedAt: '2026-11-22T10:18:00Z',
    sizeLabel: '1.8 MB',
    visibleInPortal: true,
    confidentialityLevel: 'Restrito LGPD Art. 11',
  },
  {
    id: 'doc-2',
    requestId: 'req-demo-2',
    fileName: 'PCMSO_PGR_Consolidado_Demo.pdf',
    category: 'Prontuário Médico',
    uploadedBy: 'Cliente',
    uploadedAt: '2026-11-15T09:42:00Z',
    sizeLabel: '4.2 MB',
    visibleInPortal: true,
    confidentialityLevel: 'Restrito LGPD Art. 11',
  },
  {
    id: 'doc-3',
    requestId: 'req-demo-3',
    fileName: 'Parecer_Tecnico_Medico_MP20261029_Demo.pdf',
    category: 'Laudo / Parecer',
    uploadedBy: 'Equipe Celimed Perícias Médicas',
    uploadedAt: '2026-11-18T16:55:00Z',
    sizeLabel: '940 KB',
    visibleInPortal: true,
    confidentialityLevel: 'Restrito LGPD Art. 11',
  },
];

export const INITIAL_DEMO_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'log-1',
    timestamp: '2026-11-26T16:10:00Z',
    actor: 'Coordenação Técnica (Demo)',
    action: 'Alteração de status',
    targetProtocol: 'MP-2026-1047',
    details: 'Solicitação movida para triagem documental (Em análise).',
  },
  {
    id: 'log-2',
    timestamp: '2026-11-24T14:20:00Z',
    actor: 'Coordenação Técnica (Demo)',
    action: 'Envio de proposta',
    targetProtocol: 'MP-2026-1042',
    details: 'Proposta de honorários registrada e disponibilizada no Portal do Cliente.',
  },
  {
    id: 'log-3',
    timestamp: '2026-11-18T16:55:00Z',
    actor: 'Equipe Celimed Perícias Médicas (Demo)',
    action: 'Publicação de parecer seguro',
    targetProtocol: 'MP-2026-1029',
    details: 'Documento Parecer_Tecnico_Medico_MP20261029_Demo.pdf liberado para acesso temporário.',
  },
];
