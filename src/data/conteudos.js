// src/data/conteudos.js
// Conteúdos Programáticos completos do Edital nº 001/2026 - Prefeitura Municipal de Quiterianópolis - CE
// Banca: Universidade Patativa do Assaré (UPA)

export const CONTEUDOS_COMUNS = {
  Fundamental: [
    {
      id: 'port-fund',
      disciplina: 'Língua Portuguesa (10 questões)',
      topicos: [
        'Ortografia: emprego de letras na grafia de palavras e divisão silábica',
        'Efeitos comunicativos dos sinais básicos de pontuação (exclamação, interrogação)',
        'Conhecimentos básicos de acentuação',
        'Substantivo (nome): gênero (masculino e feminino) e número (singular e plural)',
        'Ideias básicas sobre palavras sinônimas e antônimas',
        'Compreensão e interpretação de textos com palavras ou com imagens'
      ]
    },
    {
      id: 'cg-fund',
      disciplina: 'Conhecimentos Gerais (10 questões)',
      topicos: [
        'Aspectos geográficos, históricos, políticos e administrativos do Mundo, Brasil, Ceará e Quiterianópolis - CE',
        'Atualidades históricas, científicas, sociais, políticas, econômicas, culturais, ambientais e administrativas'
      ]
    }
  ],
  Medio: [
    {
      id: 'port-med',
      disciplina: 'Língua Portuguesa (10 questões)',
      topicos: [
        'Interpretação e compreensão de texto; tipos e gêneros textuais',
        'Estrutura textual: progressão temática, parágrafo, frase, oração, período, pontuação, coesão e coerência',
        'Ortografia, acentuação gráfica e emprego do sinal indicativo de crase',
        'Significados das palavras: sinônimos, antônimos, parônimos, homônimos, denotação e conotação',
        'Flexão do substantivo, figuras de linguagem e emprego dos pronomes',
        'Regência nominal e verbal; concordância nominal e verbal',
        'Variedade linguística, formalidade/informalidade e formas de tratamento',
        'Fonologia: fonemas, sílabas, encontros vocálicos/consonantais, dígrafos e divisão silábica',
        'Reescrita de frases: substituição, deslocamento e paralelismo'
      ]
    },
    {
      id: 'cg-med',
      disciplina: 'Conhecimentos Gerais (10 questões)',
      topicos: [
        'Aspectos geográficos, históricos, políticos e administrativos do Mundo, Brasil, Ceará e Quiterianópolis - CE',
        'Atualidades históricas, científicas, sociais, políticas, econômicas, culturais, ambientais e administrativas'
      ]
    }
  ],
  Superior: [
    {
      id: 'port-sup',
      disciplina: 'Língua Portuguesa (10 questões)',
      topicos: [
        'Interpretação e compreensão de texto; tipos e gêneros textuais',
        'Estrutura textual: progressão temática, parágrafo, frase, oração, período, pontuação, coesão e coerência',
        'Ortografia, acentuação gráfica e emprego do sinal indicativo de crase',
        'Significados das palavras: sinônimos, antônimos, parônimos, homônimos, denotação e conotação',
        'Flexão do substantivo, figuras de linguagem e emprego dos pronomes',
        'Regência nominal e verbal; concordância nominal e verbal',
        'Variedade linguística, fonologia e reescrita de frases (paralelismo)',
        'Emprego de tempos e modos dos verbos em português',
        'Processos de coordenação e subordinação',
        'Transitividade e regência de nomes e verbos'
      ]
    },
    {
      id: 'cg-sup',
      disciplina: 'Conhecimentos Gerais (10 questões)',
      topicos: [
        'Aspectos geográficos, históricos, políticos e administrativos do Mundo, Brasil e Ceará',
        'Atualidades históricas, científicas, sociais, políticas, econômicas, culturais, ambientais e administrativas (incluindo Quiterianópolis - CE)'
      ]
    }
  ]
};

export const CARGOS_CONTEUDOS = [
  // ================= SAÚDE & ASSISTÊNCIA SOCIAL =================
  {
    id: 'odontologo',
    cargo: 'Odontólogo',
    nivel: 'Superior',
    area: 'Saúde',
    topicos: [
      'Patologia e Diagnóstico oral',
      'Cirurgia Buco Maxilo Facial',
      'Radiologia Oral e Anestesia',
      'Odontologia Preventiva, Social e Legal',
      'Odontopediatria e Ortodontia',
      'Farmacologia e Terapêutica aplicada à Odontologia',
      'Materiais Dentários, Dentística operatória e Prótese Dentária',
      'Procedimentos Clínico-Integrados',
      'Noções de Informática (Windows, Office, Internet e E-mail)'
    ]
  },
  {
    id: 'fonoaudiologo',
    cargo: 'Fonoaudiólogo',
    nivel: 'Superior',
    area: 'Saúde / Educação',
    topicos: [
      'Morfofisiologia da audição e Audiologia (clínica, do trabalho e educacional)',
      'Processamento Auditivo Central (PAC)',
      'Neurofisiologia da fala, linguagem e distúrbios de leitura e escrita',
      'Fisiologia do sistema motor oral (sucção, deglutição e mastigação)',
      'Distúrbios articulatórios e disfagias',
      'Anatomofisiologia do sistema fonatório e disfonias',
      'Fonoaudiologia em saúde pública, ética e legislação do SUS'
    ]
  },
  {
    id: 'terapeuta-ocupacional',
    cargo: 'Terapeuta Ocupacional',
    nivel: 'Superior',
    area: 'Saúde / Educação',
    topicos: [
      'Código de Ética, Deontologia e história da TO no Brasil',
      'Modelos teóricos da prática em Terapia Ocupacional',
      'Processo terapêutico em doenças crônicas, traumato-ortopédicas, mentais, neurológicas e geriátricas',
      'Estrutura AOTA-2008, ABVD e AIVD',
      'Processos grupais e Reabilitação Baseada na Comunidade (RBC)',
      'Ergonomia, órteses, próteses e tecnologia assistiva',
      'Reabilitação cognitiva e Classificação Internacional de Funcionalidade (CIF)'
    ]
  },
  {
    id: 'psicologo',
    cargo: 'Psicólogo',
    nivel: 'Superior',
    area: 'Saúde / Educação',
    topicos: [
      'Psicologia e saúde: papel na equipe multiprofissional',
      'Saúde mental e estágios do desenvolvimento infantil',
      'Resoluções CFP nº 001/99, 018/02, 007/03 e 010/05',
      'Lei Federal nº 10.216/2001 (Reforma Psiquiátrica)',
      'Psicopatologia (neuroses, psicoses e perversões) e terapia familiar/sistêmica',
      'SUS (CF/88 arts. 194-200, Leis nº 8.080/90 e 8.142/90, Decreto nº 7.508/2011)',
      'Doenças de notificação compulsória, Resolução CNS nº 453/2012 e Código de Ética'
    ]
  },
  {
    id: 'assistente-social',
    cargo: 'Assistente Social',
    nivel: 'Superior',
    area: 'Saúde / Educação',
    topicos: [
      'Lei Federal nº 8.662/93 e Código de Ética do Assistente Social',
      'Política Nacional do Idoso, Estatuto do Idoso e Estatuto da Pessoa com Deficiência',
      'Políticas Sociais Públicas, Seguridade Social, SUS, LOAS e SUAS',
      'Planejamento, administração e pesquisa social no Serviço Social',
      'CREAS, interdisciplinaridade, movimentos sociais e Terceiro Setor',
      'Estatuto da Criança e do Adolescente (ECA)',
      'Lei Orgânica do Município, ética, cidadania e Informática Básica'
    ]
  },
  {
    id: 'farmaceutico',
    cargo: 'Farmacêutico',
    nivel: 'Superior',
    area: 'Saúde',
    topicos: [
      'SUS (Leis nº 8.080/90 e 8.142/90, Decreto nº 7.508/2011) e doenças de notificação compulsória',
      'Política Nacional de Medicamentos e uso racional de medicamentos',
      'Ciclo da Assistência Farmacêutica (seleção, programação, aquisição, distribuição e dispensação)',
      'Logística, gerenciamento de farmácia, almoxarifado e controle de estoque',
      'Vigilância sanitária/epidemiológica e farmacovigilância',
      'Farmacologia básica/clínica, farmacocinética e controle de qualidade',
      'Bioquímica, microbiologia, fitoterapia, homeopatia e boas práticas de fabricação'
    ]
  },
  {
    id: 'educador-fisico',
    cargo: 'Educador Físico',
    nivel: 'Superior',
    area: 'Saúde',
    topicos: [
      'Histórico da Educação Física, higiene, saúde e primeiros socorros',
      'Anomalias da coluna (cifose, escoliose, lordose) e postura adequada',
      'Sistema locomotor humano (esqueleto, articulações e músculos)',
      'Esportes: futebol, futsal, vôlei, basquete, atletismo e natação',
      'Danças folclóricas brasileiras/paraenses, clássica e populares',
      'Ginástica rítmica, olímpica e de academia; alongamento vs. flexibilidade'
    ]
  },
  {
    id: 'nutricionista',
    cargo: 'Nutricionista',
    nivel: 'Superior',
    area: 'Educação',
    topicos: [
      'Unidades de Alimentação e Nutrição (UAN), HACCP e higiene/segurança',
      'Nutrição normal, leis da alimentação e planejamento dietético (adulto e idoso)',
      'Diagnósticos antropométricos',
      'Dietoterapia (cardiovascular, obesidade, diabetes, dislipidemias e renal)',
      'Carências nutricionais e terapia nutricional enteral e parenteral',
      'ANVISA (Portaria 272/98, RDC 63/00, Portaria 135/05 e Portaria SAS 15/06)',
      'Ética, SUS e Noções de Informática'
    ]
  },

  // ================= FISCALIZAÇÃO, CONTROLE, MEIO AMBIENTE & INFRAESTRUTURA =================
  {
    id: 'assistente-controle-interno',
    cargo: 'Assistente de Controle Interno',
    nivel: 'Medio',
    area: 'Gabinete da Prefeita',
    topicos: [
      'Contabilidade Geral (ativo, passivo, PL, escrituração, Balanço, DRE, DFC, folha e patrimônio)',
      'Auditoria e Controle Interno (procedimentos, riscos, relatórios e ética)',
      'Administração Pública (princípios, orçamento, Lei nº 4.320/64 e LRF - LC nº 101/00)',
      'Licitações e Contratos Administrativos (Lei nº 14.133/2021)',
      'Legislação Tributária (CTN - Lei nº 5.172/66)',
      'Informática (Windows, Word/Excel/PowerPoint 2016, e-mail, internet e segurança)'
    ]
  },
  {
    id: 'fiscal-tributos',
    cargo: 'Fiscal de Tributos',
    nivel: 'Medio',
    area: 'Finanças',
    topicos: [
      'Taxas, tributos, impostos, emolumentos e fato gerador',
      'Isenção dos contribuintes e responsabilidade tributária',
      'Lei nº 14.133/2021',
      'Contribuição de melhoria e hierarquia das normas',
      'Código de Postura Municipal, CTN e Código Tributário Municipal',
      'Constituição Federal e noções básicas de atendimento ao público'
    ]
  },
  {
    id: 'fiscal-ambiental',
    cargo: 'Fiscal Ambiental',
    nivel: 'Superior',
    area: 'Meio Ambiente',
    topicos: [
      'Abastecimento de água e esgotamento sanitário',
      'Poluição aquática, terrestre, atmosférica, sonora e visual',
      'Microbiologia aplicada à Engenharia Sanitária e Ambiental',
      'Educação ambiental e Lei de Crimes Ambientais',
      'Infrações, penalidades, licenciamento e apreensão',
      'Legislação Florestal do Ceará (Lei 12.488/95, Decretos 24.220/96 e 24.221/96)',
      'Noções de Informática (Windows, Office, Internet e E-mail)'
    ]
  },
  {
    id: 'tecnico-ambiental',
    cargo: 'Técnico Ambiental',
    nivel: 'Medio',
    area: 'Meio Ambiente',
    topicos: [
      'Meio ambiente, ecologia e sustentabilidade',
      'Legislação (CF art. 225, Lei 6.938/81, Lei 9.795/99, Lei 12.305/10, Lei 9.605/98, Lei 12.651/12)',
      'Monitoramento ambiental, saneamento e poluição',
      'Resíduos sólidos, coleta seletiva e logística reversa',
      'Conservação ambiental, APPs e licenciamento',
      'Microbiologia ambiental, educação ambiental e Noções de Informática'
    ]
  },
  {
    id: 'medico-veterinario',
    cargo: 'Médico Veterinário',
    nivel: 'Superior',
    area: 'Saúde / Agricultura',
    topicos: [
      'Anatomia, fisiologia e patologia dos animais domésticos e não domésticos',
      'Produção e inspeção sanitária de alimentos de origem animal e APPCC',
      'Sanidade animal, defesa sanitária e epidemiologia',
      'Doenças listas A e B da OIE e clínica médica',
      'Legislação federal e organismos internacionais (OIE, OMC, FAO)',
      'Saúde pública e principais zoonoses'
    ]
  },
  {
    id: 'tecnico-agricola',
    cargo: 'Técnico Agrícola',
    nivel: 'Medio',
    area: 'Agricultura',
    topicos: [
      'Zootecnia geral (bovinos, suínos, aves, ovinos, apicultura e piscicultura)',
      'Economia, administração e extensão rural',
      'Hidrologia, irrigação, drenagem e conservação do solo',
      'Culturas: milho, feijão de corda, mandioca, batata-doce e cana-de-açúcar',
      'Fruticultura, olericultura e controle de pragas/agrotóxicos',
      'Máquinas/implementos agrícolas, GPS e integração lavoura-pecuária'
    ]
  },
  {
    id: 'topografo',
    cargo: 'Topógrafo',
    nivel: 'Medio',
    area: 'Governo',
    topicos: [
      'Levantamentos topográficos planialtimétricos, cartografia e taqueometria',
      'Medição eletrônica de ângulos/distâncias e uso do GPS',
      'Rumo, azimute, ângulo interno e caminhamento perimétrico',
      'Nivelamentos (geométrico, barométrico e trigonométrico) e curvas de nível',
      'Padronização de desenho técnico, escalas e convenções gráficas'
    ]
  },
  {
    id: 'gari',
    cargo: 'Gari',
    nivel: 'Fundamental',
    area: 'Governo',
    topicos: [
      'Equipamentos e processos de coleta de resíduos domiciliares, comerciais e públicos',
      'Tipos de resíduos (orgânicos, recicláveis e rejeitos)',
      'Noções básicas de higiene pessoal e ambiental',
      'Segurança do trabalho e uso de EPIs',
      'Destinação final de resíduos, aterro sanitário e coleta seletiva',
      'Trabalho em equipe e atendimento ao público'
    ]
  },

  // ================= EDUCAÇÃO & TECNOLOGIA =================
  {
    id: 'tecnico-informatica',
    cargo: 'Técnico de Informática',
    nivel: 'Medio',
    area: 'Educação',
    topicos: [
      'Microinformática, hardware, software, conexões, interfaces e backup',
      'Sistemas operacionais Windows e Linux',
      'Digitação e formatos de arquivos de imagem',
      'MS Office (Word, Excel, PowerPoint), OpenOffice e atalhos de teclado',
      'Internet, navegadores, pesquisa, e-mail e utilização de recursos web'
    ]
  },
  {
    id: 'secretario-escolar',
    cargo: 'Secretário Escolar',
    nivel: 'Superior',
    area: 'Educação',
    topicos: [
      'Escrituração escolar, arquivo escolar, atendimento ao público e redação oficial',
      'Noções básicas de Informática',
      'LDB (Lei nº 9.394/96) e alterações (Leis 10.793/03, 10.639/03, 11.114/05, 11.274/06 e 12.976/13)',
      'Diretrizes Curriculares Nacionais (Resoluções CNE/SEB nº 4/10 e 7/10)',
      'ECA (Lei nº 8.069/90), LBI (Lei nº 13.146/15), PNE (Lei nº 13.005/14) e BNCC/2018'
    ]
  },
  {
    id: 'psicopedagogo',
    cargo: 'Psicopedagogo',
    nivel: 'Superior',
    area: 'Educação',
    topicos: [
      'Teorias do desenvolvimento e aprendizagem (Piaget e Vygotsky)',
      'Alfabetização, letramento, psicogênese da língua escrita e visão construtivista do erro',
      'Educação inclusiva, currículo, cidadania e gestão escolar participativa / PPP',
      'Avaliação diagnóstica, qualitativa e institucional',
      'Ensino das áreas básicas e temas transversais',
      'Legislação: CF/88 (arts. 205-219), LDB (9.394/96) e ECA (8.069/90)'
    ]
  },
  {
    id: 'peb-i',
    cargo: 'Professor PEB I — Polivalente',
    nivel: 'Superior',
    area: 'Educação',
    topicos: [
      'Ética docente, função social da escola e LDB (Lei nº 9.394/96)',
      'Construtivismo (Piaget, Ferreiro) e pensamento de Vygotsky',
      'Alfabetização, letramento e Ensino Fundamental de 9 anos',
      'Educação inclusiva e Diretrizes para Educação Especial',
      'BNCC nos Anos Iniciais (Língua Portuguesa e Matemática)',
      'Planejamento, avaliação, competências/habilidades e interdisciplinaridade'
    ]
  },
  {
    id: 'peb-ii-portugues',
    cargo: 'Professor PEB II — Língua Portuguesa',
    nivel: 'Superior',
    area: 'Educação',
    topicos: [
      'Compreensão e interpretação de textos verbais e não-verbais',
      'Modos de organização textual, coesão, coerência e intertextualidade',
      'Níveis/funções da linguagem, prosódia e semântica',
      'Ortografia, pontuação, formação de palavras e flexões',
      'Sintaxe da oração e do período; concordância e regência',
      'Estilística: figuras de linguagem, de palavras, de sintaxe e de pensamento'
    ]
  },
  {
    id: 'peb-ii-matematica',
    cargo: 'Professor PEB II — Matemática',
    nivel: 'Superior',
    area: 'Educação',
    topicos: [
      'Área, volume e trigonometria (triângulo e circunferência)',
      'Conjuntos e sistemas numéricos; funções e equações de 1º e 2º graus',
      'Análise combinatória e probabilidade (incluindo Teorema de Bayes)',
      'Produtos notáveis, logaritmos, polinômios, PA e PG',
      'Matrizes, determinantes e sistemas lineares',
      'Matemática financeira: razão, proporção, regra de três, porcentagem e juros'
    ]
  },
  {
    id: 'peb-ii-ciencias',
    cargo: 'Professor PEB II — Ciências da Natureza',
    nivel: 'Superior',
    area: 'Educação',
    topicos: [
      'Biologia: origem da vida, citologia, embriologia, genética, evolução, ecologia e seres vivos',
      'Química: estados físicos, misturas, estrutura atômica, ligações, reações, funções e termoquímica',
      'Física: óptica, energia, eletricidade, cinemática, leis de Newton e som'
    ]
  },
  {
    id: 'peb-ii-educacao-fisica',
    cargo: 'Professor PEB II — Educação Física',
    nivel: 'Superior',
    area: 'Educação',
    topicos: [
      'História e função social da Educação Física escolar',
      'Tendências e abordagens pedagógicas críticas',
      'Aprendizagem motora, desenvolvimento infantil/adolescente e fisiologia do exercício',
      'O lúdico, jogo/esporte e cultura corporal de movimento',
      'Inclusão e avaliação em Educação Física'
    ]
  },
  {
    id: 'peb-ii-ingles',
    cargo: 'Professor PEB II — Inglês',
    nivel: 'Superior',
    area: 'Educação',
    topicos: [
      'Texts Comprehension, pronouns, TO BE, articles and plural of nouns',
      'Verb tenses (Continuous, Simple Past/Present/Future, Perfect)',
      'Prepositions, comparatives/superlatives and genitive case',
      'Anomalous verbs, question tags and conditional sentences',
      'Relative pronouns, reported speech, passive voice and countable/uncountable nouns'
    ]
  },
  {
    id: 'prof-libras',
    cargo: 'Professor de Libras',
    nivel: 'Superior',
    area: 'Educação',
    topicos: [
      'Fundamentos da Educação Especial, identidade e cultura surda',
      'Lei de Libras (Lei nº 10.436/02) e Decreto nº 5.626/05',
      'Linguística e gramática de Libras: formação dos sinais e pronomes',
      'Numerais, tipos de frases, advérbios, expressões idiomáticas, adjetivos e comparativos',
      'Tipos de verbos e uso dos classificadores na Libras'
    ]
  },
  {
    id: 'prof-musica',
    cargo: 'Professor de Música',
    nivel: 'Superior',
    area: 'Educação',
    topicos: [
      'Musicalização infantil e projetos sociais de música',
      'Teoria, leitura, harmonia, análise e percepção musical',
      'Instrumentos musicais, tessitura, história e estilos musicais',
      'Técnica vocal, respiração, canto e percussão corporal',
      'Noções básicas de direção e regência de grupos'
    ]
  }
];
