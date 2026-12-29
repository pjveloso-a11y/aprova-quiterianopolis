import React, { useState, useEffect, useMemo } from 'react';
import { CONTEUDOS_COMUNS, CARGOS_CONTEUDOS } from './data/conteudos';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  RotateCcw,
  Play,
  Pause,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  FileText,
  BarChart3,
  ExternalLink,
  Calendar,
  MapPin,
  Users,
  Search,
  Download,
  X,
  Heart,
  Copy,
  Check
} from 'lucide-react';

// ================= DADOS OFICIAIS DO EDITAL Nº 001/2026 - RETIFICADO (ADITIVO Nº 01/2026) =================

const INFO_EDITAL = {
  titulo: 'Concurso Público nº 001/2026 - Retificado',
  orgao: 'Prefeitura Municipal de Quiterianópolis - CE',
  banca: 'Universidade Patativa do Assaré (UPA)',
  siteBanca: 'https://www.universidadepatativa.com.br',
  linkInscricao: 'https://candidato.selecoesupa.com/login',
  provaTitulos: {
    itens: [
      { titulo: 'Doutorado', valor: '1,10 (máx. 1)' },
      { titulo: 'Mestrado', valor: '1,00 (máx. 1)' },
      { titulo: 'Especialização (mín. 360h na área)', valor: '1,00 (máx. 1)' },
      { titulo: 'Certificados de 80h ou mais', valor: '0,30 cada (máx. 3 = 0,90)' }
    ]
  }
};


// ================= CONFIGURAÇÃO DO PIX PARA DOAÇÃO =================
const PIX_INFO = {
  chave: '00143670336', // <-- Substitua pela sua chave Pix
  tipo: 'CPF',     // <-- Ex: E-mail, Celular, CPF ou Chave Aleatória
  beneficiario: 'Pedro Júnior Gonçalves Veloso',
  banco: 'Bradesco',          // <-- Ex: Nubank, Banco do Brasil, Caixa
  qrCode: '/pix-qr.png'        // <-- Opcional: imagem na pasta public (ex: public/pix-qr.png)
};

const CRONOGRAMA_EDITAL = [
  { data: '09/12 e 10/12/2026', evento: 'Solicitação de isenção da taxa de inscrição (site da UPA)' },
  { data: '22/12/2026', evento: 'Resultado preliminar da solicitação de isenção' },
  { data: '23/12/2026', evento: 'Recursos contra o resultado da isenção' },
  { data: '28/12/2026', evento: 'Resultado final da isenção após recursos' },
  { data: '11/12/2026 a 10/01/2027', evento: 'Período de inscrições online' },
  { data: '11/01/2027', evento: 'Último dia para pagamento do boleto bancário' },
  { data: '13/01/2027', evento: 'Publicação das inscrições deferidas/indeferidas' },
  { data: '14/01/2027', evento: 'Recursos das inscrições (boleto e PcD)' },
  { data: '20/01/2027', evento: 'Resultado final das inscrições e concorrência por cargo' },
  { data: '17/02/2027', evento: 'Liberação do Cartão de Confirmação (local, sala e horário)' },
  { data: '21/02/2027', evento: 'REALIZAÇÃO DA PROVA OBJETIVA (em Quiterianópolis - CE)', destaque: true },
  { data: '22/02/2027', evento: 'Publicação do Gabarito Preliminar' },
  { data: '23/02/2027', evento: 'Recursos contra a Prova Objetiva e Gabarito Preliminar' },
  { data: '09/03/2027', evento: 'Resultado dos recursos e Gabarito Oficial' },
  { data: '11/03/2027', evento: 'Resultado Preliminar da 1ª Etapa (Prova Objetiva)' },
  { data: '12/03/2027', evento: 'Recursos do resultado preliminar da 1ª Etapa' },
  { data: '18/03/2027', evento: 'Resultado Oficial da 1ª Etapa (Prova Objetiva)' },
  { data: '22/03 e 23/03/2027', evento: 'Entrega dos Títulos — 2ª Etapa (Av. Laurindo Gomes, 152, Centro)' },
  { data: '08/04/2027', evento: 'Resultado Preliminar da 2ª Etapa (Prova de Títulos)' },
  { data: '09/04/2027', evento: 'Recursos contra o resultado da Prova de Títulos' },
  { data: '14/04/2027', evento: 'Resultado Oficial de Títulos e RESULTADO FINAL CLASSIFICATÓRIO', destaque: true }
];

const VAGAS_EDITAL = [
  { quadro: 'A', area: 'Saúde (Sede)', nivel: 'Superior', cargo: 'Fonoaudiólogo', vagas: 1, cr: 1, ch: '30h', salario: 'R$ 5.000,00' },
  { quadro: 'A', area: 'Saúde (Sede)', nivel: 'Superior', cargo: 'Terapeuta Ocupacional', vagas: 1, cr: 1, ch: '30h', salario: 'R$ 5.000,00' },
  { quadro: 'A', area: 'Saúde (Sede)', nivel: 'Superior', cargo: 'Psicólogo', vagas: 1, cr: 1, ch: '30h', salario: 'R$ 3.242,00' },
  { quadro: 'A', area: 'Saúde (Sede)', nivel: 'Superior', cargo: 'Médico Veterinário', vagas: 1, cr: 0, ch: '30h', salario: 'R$ 3.242,00' },
  { quadro: 'A', area: 'Saúde (Sede)', nivel: 'Superior', cargo: 'Assistente Social', vagas: 1, cr: 1, ch: '30h', salario: 'R$ 2.760,99' },
  { quadro: 'A', area: 'Saúde (Sede)', nivel: 'Superior', cargo: 'Farmacêutico', vagas: 1, cr: 0, ch: '30h', salario: 'R$ 3.242,00' },
  { quadro: 'A', area: 'Saúde (Sede)', nivel: 'Superior', cargo: 'Educador Físico', vagas: 2, cr: 2, ch: '20h', salario: 'R$ 2.431,50' },
  { quadro: 'B', area: 'Saúde (Santa Maria e Baixio)', nivel: 'Superior', cargo: 'Odontólogo', vagas: 2, cr: 1, ch: '40h', salario: 'R$ 6.152,15' },
  { quadro: 'C', area: 'Finanças (Sede)', nivel: 'Médio', cargo: 'Fiscal de Tributos', vagas: 1, cr: 0, ch: '40h', salario: 'R$ 1.621,00' },
  { quadro: 'D', area: 'Obras e Serviços Públicos', nivel: 'Fundamental', cargo: 'Gari', vagas: 5, cr: 5, ch: '40h', salario: 'R$ 1.621,00' },
  { quadro: 'D', area: 'Obras e Serviços Públicos', nivel: 'Médio/Técnico', cargo: 'Topógrafo', vagas: 1, cr: 1, ch: '40h', salario: 'R$ 4.010,53' },
  { quadro: 'E', area: 'Gabinete da Prefeita (Sede)', nivel: 'Médio', cargo: 'Assistente de Controle Interno', vagas: 1, cr: 0, ch: '40h', salario: 'R$ 1.621,00' },
  { quadro: 'F', area: 'Meio Ambiente (Sede)', nivel: 'Médio/Técnico', cargo: 'Técnico Ambiental', vagas: 2, cr: 0, ch: '40h', salario: 'R$ 3.242,00' },
  { quadro: 'F', area: 'Meio Ambiente (Sede)', nivel: 'Superior', cargo: 'Fiscal Ambiental', vagas: 1, cr: 0, ch: '20h', salario: 'R$ 3.242,00' },
  { quadro: 'G', area: 'Agricultura (Sede)', nivel: 'Médio/Técnico', cargo: 'Técnico Agrícola', vagas: 1, cr: 0, ch: '40h', salario: 'R$ 1.621,00' },
  { quadro: 'G', area: 'Agricultura (Sede)', nivel: 'Superior', cargo: 'Médico Veterinário', vagas: 1, cr: 0, ch: '30h', salario: 'R$ 3.242,00' },
  { quadro: 'H', area: 'Educação (Sede)', nivel: 'Médio/Técnico', cargo: 'Técnico de Informática', vagas: 2, cr: 0, ch: '20h', salario: 'R$ 1.621,00' },
  { quadro: 'H', area: 'Educação (Sede)', nivel: 'Superior', cargo: 'Prof. Educação Básica I - Polivalente', vagas: 10, cr: 0, ch: '20h', salario: 'R$ 2.821,50' },
  { quadro: 'H', area: 'Educação (Sede)', nivel: 'Superior', cargo: 'Professor de Música', vagas: 1, cr: 0, ch: '20h', salario: 'R$ 2.821,50' },
  { quadro: 'H', area: 'Educação (Sede)', nivel: 'Superior', cargo: 'Professor de Libras', vagas: 1, cr: 1, ch: '40h', salario: 'R$ 5.643,40' },
  { quadro: 'H', area: 'Educação (Sede)', nivel: 'Superior', cargo: 'Psicólogo', vagas: 2, cr: 0, ch: '30h', salario: 'R$ 3.242,00' },
  { quadro: 'H', area: 'Educação (Sede)', nivel: 'Superior', cargo: 'Assistente Social', vagas: 1, cr: 1, ch: '30h', salario: 'R$ 3.242,00' },
  { quadro: 'H', area: 'Educação (Sede)', nivel: 'Superior', cargo: 'Terapeuta Ocupacional', vagas: 1, cr: 1, ch: '30h', salario: 'R$ 5.000,00' },
  { quadro: 'H', area: 'Educação (Sede)', nivel: 'Superior', cargo: 'Fonoaudiólogo', vagas: 1, cr: 1, ch: '30h', salario: 'R$ 5.000,00' },
  { quadro: 'H', area: 'Educação (Sede)', nivel: 'Superior', cargo: 'Nutricionista', vagas: 1, cr: 1, ch: '40h', salario: 'R$ 4.010,93' },
  { quadro: 'I', area: 'Educação (Santa Maria)', nivel: 'Superior', cargo: 'Prof. Português / Matemática / Ciências / Música / Inglês / PEB I', vagas: 7, cr: 0, ch: '20h', salario: 'R$ 2.821,50' },
  { quadro: 'J', area: 'Educação (São Francisco)', nivel: 'Superior', cargo: 'Prof. Português / Matemática / Música / PEB I / Secretário Escolar', vagas: 6, cr: 0, ch: '20h/40h', salario: 'R$ 2.760 a R$ 2.821,50' },
  { quadro: 'K', area: 'Educação (Angical)', nivel: 'Superior', cargo: 'Prof. Português / Matemática / PEB I', vagas: 4, cr: 0, ch: '20h', salario: 'R$ 2.821,50' },
  { quadro: 'L', area: 'Educação (Santa Rita)', nivel: 'Superior', cargo: 'Prof. Português / PEB I / Inglês', vagas: 4, cr: 0, ch: '20h', salario: 'R$ 2.821,50' },
  { quadro: 'M', area: 'Educação (São Pedro)', nivel: 'Superior', cargo: 'Prof. Português / PEB I', vagas: 3, cr: 0, ch: '20h', salario: 'R$ 2.821,50' },
  { quadro: 'N', area: 'Educação (Barra dos Ricardos)', nivel: 'Superior', cargo: 'Prof. Mat. / Ciências / PEB I / Ed. Física / Psicopedagogo', vagas: 5, cr: 0, ch: '20h', salario: 'R$ 2.821,50' },
  { quadro: 'O', area: 'Educação (Algodões)', nivel: 'Superior', cargo: 'Prof. Mat. / Ciências / PEB I / Ed. Física / Psicopedagogo', vagas: 6, cr: 0, ch: '20h', salario: 'R$ 2.821,50' },
  { quadro: 'P', area: 'Educação (Besouro)', nivel: 'Superior', cargo: 'Prof. Mat. / Ciências / PEB I / Psicopedagogo', vagas: 5, cr: 0, ch: '20h', salario: 'R$ 2.821,50' },
  { quadro: 'Q', area: 'Educação (Gavião)', nivel: 'Superior', cargo: 'PEB I / Secretário Escolar', vagas: 3, cr: 0, ch: '20h/40h', salario: 'R$ 2.760 a R$ 2.821,50' },
  { quadro: 'R', area: 'Educação (Pombo)', nivel: 'Superior', cargo: 'PEB I / Psicopedagogo / Secretário Escolar', vagas: 3, cr: 0, ch: '20h/40h', salario: 'R$ 2.760 a R$ 2.821,50' },
  { quadro: 'S', area: 'Educação (São Jerônimo)', nivel: 'Superior', cargo: 'Prof. Educação Básica I - Polivalente', vagas: 1, cr: 0, ch: '20h', salario: 'R$ 2.821,50' }
];

const QUESTOES = [
  {
    id: 1,
    disciplina: 'Edital 001/2026',
    enunciado: 'De acordo com o Edital nº 001/2026 de Quiterianópolis, qual o mínimo de acertos exigido na Prova Objetiva (30 questões) para ser aprovado?',
    alternativas: [
      '50% de acertos (15 questões)',
      '60% de acertos (18 questões)',
      '70% de acertos (21 questões)',
      '40% de acertos (12 questões)'
    ],
    correta: 1,
    comentario: 'O item 8.1 estabelece que somente serão aprovados os candidatos que obtiverem nota igual ou superior a 60% de acertos no caderno de provas (18 de 30 questões).'
  },
  {
    id: 2,
    disciplina: 'Conhecimentos Gerais',
    enunciado: 'O município de Quiterianópolis está localizado em qual região do Estado do Ceará?',
    alternativas: ['Cariri', 'Sertão dos Inhamuns', 'Litoral Leste', 'Serra da Ibiapaba'],
    correta: 1,
    comentario: 'Quiterianópolis integra a região dos Sertões dos Inhamuns, no sudoeste cearense, fazendo divisa com o Estado do Piauí.'
  },
  {
    id: 3,
    disciplina: 'Língua Portuguesa',
    enunciado: 'Assinale a alternativa em que o emprego do acento indicativo de crase está CORRETO:',
    alternativas: [
      'O candidato começou à estudar cedo.',
      'Entregou o documento à diretora do setor.',
      'Ele se referiu à aquele edital publicado ontem.',
      'A prova será realizada à partir das 8 horas.'
    ],
    correta: 1,
    comentario: 'A crase ocorre antes de palavra feminina determinada ("a diretora") exigida pelo verbo "entregar" (entregar algo a alguém). Não ocorre crase antes de verbo.'
  },
  {
    id: 4,
    disciplina: 'Edital 001/2026',
    enunciado: 'Qual é a banca organizadora responsável pelo Concurso Público nº 001/2026 de Quiterianópolis?',
    alternativas: [
      'IDECAN',
      'FUNECE / CEV',
      'Universidade Patativa do Assaré (UPA)',
      'CONSULPAM'
    ],
    correta: 2,
    comentario: 'Conforme o edital, a banca organizadora é a Universidade Patativa do Assaré (UPA).'
  },
  {
    id: 5,
    disciplina: 'Edital 001/2026',
    enunciado: 'Em relação à 2ª Etapa (Prova de Títulos), assinale a alternativa CORRETA:',
    alternativas: [
      'Aplica-se a todos os níveis de escolaridade (Fundamental, Médio e Superior).',
      'Aplica-se somente aos cargos de Nível Superior, com pontuação máxima de 4,00 pontos.',
      'Os títulos devem ser enviados exclusivamente por e-mail.',
      'Certificados de 40h valem 1,00 ponto cada.'
    ],
    correta: 1,
    comentario: 'A Prova de Títulos é apenas para cargos de Nível Superior, vale no máximo 4,00 pontos e tem entrega presencial marcada para 22 e 23/03/2027.'
  },
  {
    id: 6,
    disciplina: 'Edital 001/2026',
    enunciado: 'Qual é o primeiro critério de desempate previsto no concurso de Quiterianópolis?',
    alternativas: [
      'Maior nota em Língua Portuguesa.',
      'Maior nota em Matemática.',
      'Maior nota em Conhecimentos Específicos.',
      'Menor número de inscrição.'
    ],
    correta: 2,
    comentario: 'O 1º critério de desempate é a maior nota em Conhecimentos Específicos; o 2º é maior nota em Língua Portuguesa; o 3º é a idade mais elevada.'
  },
  {
    id: 7,
    disciplina: 'Língua Portuguesa',
    enunciado: 'Assinale a alternativa em que a concordância verbal está CORRETA:',
    alternativas: [
      'Fazem dois meses que saiu o edital.',
      'Houveram muitas dúvidas sobre a inscrição.',
      'Faz dois meses que saiu o edital.',
      'Existe muitos candidatos inscritos.'
    ],
    correta: 2,
    comentario: 'Os verbos "fazer" (indicando tempo decorrido) e "haver" (no sentido de existir) são impessoais e ficam sempre no singular.'
  },
  {
    id: 8,
    disciplina: 'Língua Portuguesa',
    enunciado: 'Na frase "Os candidatos, embora cansados, continuaram estudando", a palavra destacada "embora" indica ideia de:',
    alternativas: ['Causa', 'Concessão', 'Finalidade', 'Tempo'],
    correta: 1,
    comentario: '"Embora" é uma conjunção subordinativa concessiva, pois indica um fato contrário ao esperado (mesmo cansados, continuaram estudando).'
  },
  {
    id: 9,
    disciplina: 'Língua Portuguesa',
    enunciado: 'Assinale a opção em que todas as palavras estão escritas CORRETAMENTE:',
    alternativas: [
      'Excessão, previlégio e pesquiza.',
      'Exceção, privilégio e pesquisa.',
      'Exceção, previlégio e pesquisa.',
      'Excessão, privilégio e pesquiza.'
    ],
    correta: 1,
    comentario: 'A grafia correta segundo a norma culta é: exceção (com ç), privilégio (com pri) e pesquisa (com s).'
  },
  {
    id: 10,
    disciplina: 'Matemática',
    enunciado: 'Uma taxa de inscrição de R$ 150,00 sofreu um desconto de 20%. Qual é o novo valor a pagar?',
    alternativas: ['R$ 110,00', 'R$ 120,00', 'R$ 125,00', 'R$ 130,00'],
    correta: 1,
    comentario: '20% de 150 = 0,20 × 150 = 30. Subtraindo o desconto: 150 − 30 = R$ 120,00.'
  },
  {
    id: 11,
    disciplina: 'Matemática',
    enunciado: 'Se 3 servidores analisam 12 processos em 1 hora, quantos processos 5 servidores analisam no mesmo ritmo em 1 hora?',
    alternativas: ['15 processos', '18 processos', '20 processos', '24 processos'],
    correta: 2,
    comentario: 'Cada servidor analisa 12 ÷ 3 = 4 processos por hora. Logo, 5 servidores analisam 5 × 4 = 20 processos.'
  },
  {
    id: 12,
    disciplina: 'Matemática',
    enunciado: 'Qual é o valor de x na equação: 3x − 5 = 16?',
    alternativas: ['5', '6', '7', '8'],
    correta: 2,
    comentario: 'Somando 5 nos dois lados: 3x = 21. Dividindo por 3: x = 7.'
  },
  {
    id: 13,
    disciplina: 'Raciocínio Lógico',
    enunciado: 'Qual é o próximo número da sequência lógica: 2, 6, 12, 20, 30, ___?',
    alternativas: ['36', '40', '42', '48'],
    correta: 2,
    comentario: 'As diferenças aumentam de 2 em 2: +4, +6, +8, +10. A próxima diferença é +12, então 30 + 12 = 42.'
  },
  {
    id: 14,
    disciplina: 'Informática',
    enunciado: 'No Windows, qual atalho de teclado é usado para copiar um arquivo ou texto selecionado?',
    alternativas: ['Ctrl + V', 'Ctrl + X', 'Ctrl + C', 'Ctrl + Z'],
    correta: 2,
    comentario: 'Ctrl + C copia, Ctrl + V cola, Ctrl + X recorta e Ctrl + Z desfaz a última ação.'
  },
  {
    id: 15,
    disciplina: 'Informática',
    enunciado: 'No Microsoft Excel (em português), qual fórmula soma automaticamente os valores das células de A1 até A10?',
    alternativas: ['=TOTAL(A1:A10)', '=SOMA(A1:A10)', '=SOMAR(A1-A10)', '=ADD(A1:A10)'],
    correta: 1,
    comentario: 'Em português, a função correta é =SOMA(A1:A10), usando dois pontos (:) para indicar o intervalo.'
  },
  {
    id: 16,
    disciplina: 'Administração Pública',
    enunciado: 'Quais são os 5 princípios expressos da Administração Pública no art. 37 da Constituição Federal de 1988?',
    alternativas: [
      'Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência.',
      'Legalidade, Liberdade, Moralidade, Probidade e Economia.',
      'Licitude, Igualdade, Moralidade, Publicidade e Eficácia.',
      'Legalidade, Impessoalidade, Motivação, Publicidade e Eficiência.'
    ],
    correta: 0,
    comentario: 'São os princípios do famoso macete LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência.'
  },
  {
    id: 17,
    disciplina: 'Licitações (Lei 14.133/21)',
    enunciado: 'De acordo com a Nova Lei de Licitações e Contratos (Lei nº 14.133/2021), qual das opções abaixo NÃO é mais uma modalidade de licitação?',
    alternativas: ['Pregão', 'Concorrência', 'Carta-Convite', 'Diálogo Competitivo'],
    correta: 2,
    comentario: 'A Lei nº 14.133/2021 extinguiu as modalidades Tomada de Preços e Convite (Carta-Convite), mantendo Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo.'
  },
  {
    id: 18,
    disciplina: 'Saúde Pública (SUS)',
    enunciado: 'Qual princípio do SUS garante o atendimento a todos os cidadãos brasileiros, sem discriminação?',
    alternativas: ['Integralidade', 'Universalidade', 'Equidade', 'Descentralização'],
    correta: 1,
    comentario: 'A Universalidade determina que a saúde é um direito de todos e dever do Estado, sem qualquer tipo de discriminação.'
  },
  {
    id: 19,
    disciplina: 'Educação (LDB)',
    enunciado: 'Segundo a LDB (Lei nº 9.394/1996), a educação básica obrigatória e gratuita no Brasil abrange a faixa etária de:',
    alternativas: [
      '0 a 14 anos',
      '4 a 17 anos',
      '6 a 14 anos',
      '6 a 18 anos'
    ],
    correta: 1,
    comentario: 'Conforme o art. 4º da LDB, a educação básica obrigatória e gratuita é assegurada dos 4 aos 17 anos de idade (pré-escola, ensino fundamental e ensino médio).'
  },
  {
    id: 20,
    disciplina: 'Conhecimentos Gerais',
    enunciado: 'Na organização administrativa municipal brasileira, qual poder é responsável por fiscalizar as contas do Prefeito e elaborar leis municipais?',
    alternativas: [
      'Poder Judiciário Municipal',
      'Câmara Municipal (Poder Legislativo)',
      'Ministério Público Estadual',
      'Conselho Tutelar'
    ],
    correta: 1,
    comentario: 'O município possui Poder Executivo (Prefeito) e Poder Legislativo (Câmara Municipal de Vereadores), que legisla e fiscaliza o Executivo.'
  }
];

const FLASHCARDS = [
  {
    id: 1,
    disciplina: 'Edital 001/2026',
    frente: 'Qual é a data da Prova Objetiva de Quiterianópolis?',
    verso: '21 de fevereiro de 2027 (com 3 horas de duração, em Quiterianópolis - CE).'
  },
  {
    id: 2,
    disciplina: 'Edital 001/2026',
    frente: 'Qual é o 1º critério de desempate do concurso?',
    verso: 'Maior nota em Conhecimentos Específicos. O 2º é maior nota em Língua Portuguesa e o 3º é a idade mais elevada.'
  },
  {
    id: 3,
    disciplina: 'Edital 001/2026',
    frente: 'Quais os valores das taxas de inscrição?',
    verso: 'Fundamental: R$ 100,00 | Médio: R$ 120,00 | Superior: R$ 150,00 (pagamento até 11/01/2027).'
  },
  {
    id: 4,
    disciplina: 'Edital 001/2026',
    frente: 'Qual é o mínimo de acertos exigido para ser aprovado na Prova Objetiva?',
    verso: '60% de acertos no caderno de provas, ou seja, pelo menos 18 das 30 questões.'
  },
  {
    id: 5,
    disciplina: 'Edital 001/2026',
    frente: 'Quando acontece a entrega dos Títulos (2ª Etapa) e para quem é?',
    verso: 'Nos dias 22 e 23 de março de 2027, somente para cargos de Nível Superior (máximo de 4,00 pontos).'
  },
  {
    id: 6,
    disciplina: 'Edital 001/2026',
    frente: 'Quando sai o Resultado Final Classificatório do concurso?',
    verso: 'Em 14 de abril de 2027, junto com o resultado oficial da Prova de Títulos.'
  },
  {
    id: 7,
    disciplina: 'Conhecimentos Gerais',
    frente: 'Em qual região do Ceará fica localizado o município de Quiterianópolis?',
    verso: 'Na região dos Sertões dos Inhamuns, no sudoeste cearense, fazendo divisa com o Estado do Piauí.'
  },
  {
    id: 8,
    disciplina: 'Língua Portuguesa',
    frente: 'Ocorre crase antes de verbo?',
    verso: 'Não! Antes de verbos (ex: "a estudar", "a partir", "a fazer") nunca se usa o acento indicativo de crase.'
  },
  {
    id: 9,
    disciplina: 'Língua Portuguesa',
    frente: 'Qual é a diferença entre "há" (com H) e "a" (sem H) indicando tempo?',
    verso: '"Há" indica tempo passado (ex: há 2 anos). "A" indica tempo futuro ou distância (ex: daqui a 2 anos).'
  },
  {
    id: 10,
    disciplina: 'Saúde Pública (SUS)',
    frente: 'Quais são os 3 princípios doutrinários do SUS (Lei nº 8.080/90)?',
    verso: 'Universalidade, Integralidade e Equidade (macete: U-I-E).'
  },
  {
    id: 11,
    disciplina: 'Educação (LDB)',
    frente: 'Qual lei federal estabelece as Diretrizes e Bases da Educação Nacional (LDB)?',
    verso: 'A Lei nº 9.394, de 20 de dezembro de 1996.'
  },
  {
    id: 12,
    disciplina: 'Administração Pública',
    frente: 'Quais são os 5 princípios expressos da Administração Pública (art. 37 da CF/88)?',
    verso: 'Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (macete: LIMPE).'
  }
];

const LINKS_ESTUDO_POR_AREA = [
  {
    area: 'Língua Portuguesa (Todos os Cargos)',
    cor: 'from-blue-600 to-cyan-500',
    borda: 'border-blue-100',
    descricao: 'Interpretação de texto, crase, concordância, regência, pontuação e classes gramaticais.',
    conteudos: [
      { titulo: 'Toda Matéria — Gramática e Interpretação', url: 'https://www.todamateria.com.br/lingua-portuguesa/' },
      { titulo: 'Português.com.br — Dicas e Aulas', url: 'https://www.portugues.com.br/' },
      { titulo: 'Só Português — Exercícios e Resumos', url: 'https://www.soportugues.com.br/' },
      { titulo: 'Norma Culta — Gramática Online', url: 'https://www.normaculta.com.br/' },
{ titulo: 'Brasil Escola — Língua Portuguesa', url: 'https://brasilescola.uol.com.br/portugues' }
    ],
    simulados: [
      { titulo: 'QConcursos — Questões de Português', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/portugues-lingua-portuguesa' },
      { titulo: 'TEC Concursos — Questões de Português', url: 'https://www.tecconcursos.com.br/questoes/materias/lingua-portuguesa' },
{ titulo: 'Estratégia Questões — Língua Portuguesa', url: 'https://concursos.estrategia.com/questoes/' },
      { titulo: 'PCI Concursos — Simulados de Português', url: 'https://www.pciconcursos.com.br/simulados/lingua-portuguesa' },
      { titulo: 'Gran Questões — Português para Concursos', url: 'https://questoes.grancursosonline.com.br/' }
    ]
  },
  {
    area: 'Matemática & Raciocínio Lógico (Todos os Cargos)',
    cor: 'from-indigo-600 to-violet-500',
    borda: 'border-indigo-100',
    descricao: 'Porcentagem, regra de três, equações, geometria básica, probabilidade e lógica.',
    conteudos: [
      { titulo: 'Toda Matéria — Matemática Completa', url: 'https://www.todamateria.com.br/matematica/' },
      { titulo: 'Khan Academy — Vídeo-aulas Gratuitas', url: 'https://pt.khanacademy.org/math' },
      { titulo: 'Só Matemática — Conteúdo Passo a Passo', url: 'https://www.somatematica.com.br/' },
      { titulo: 'Mundo Educação — Matemática', url: 'https://mundoeducacao.uol.com.br/matematica' },
{ titulo: 'Brasil Escola — Matemática', url: 'https://brasilescola.uol.com.br/matematica' }
    ],
    simulados: [
      { titulo: 'QConcursos — Matemática e Raciocínio Lógico', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/matematica-raciocinio-logico' },
      { titulo: 'PCI Concursos — Simulados de Matemática', url: 'https://www.pciconcursos.com.br/simulados/matematica' },
      { titulo: 'TEC Concursos — Matemática e RLM', url: 'https://www.tecconcursos.com.br/questoes/materias/matematica' },
{ titulo: 'Estratégia Questões — Matemática e RLM', url: 'https://concursos.estrategia.com/questoes/' },
      { titulo: 'Gran Questões — Matemática e Lógica', url: 'https://questoes.grancursosonline.com.br/' }
    ]
  },
  {
    area: 'Conhecimentos Gerais & Quiterianópolis',
    cor: 'from-amber-500 to-orange-500',
    borda: 'border-amber-100',
    descricao: 'História, geografia, dados do IBGE e atualidades do Ceará e do Sertão dos Inhamuns.',
    conteudos: [
      { titulo: 'IBGE Cidades — Quiterianópolis (CE)', url: 'https://cidades.ibge.gov.br/brasil/ce/quiterianopolis/panorama' },
      { titulo: 'Prefeitura de Quiterianópolis — Portal Oficial', url: 'https://www.quiterianopolis.ce.gov.br/' },
      { titulo: 'Governo do Estado do Ceará — Notícias e Dados', url: 'https://www.ceara.gov.br/' },
      { titulo: 'Wikipédia — História e Geografia de Quiterianópolis', url: 'https://pt.wikipedia.org/wiki/Quiterian%C3%B3polis' },
{ titulo: 'IPECE — Perfil Municipal (Ceará)', url: 'https://www.ipece.ce.gov.br/' }
    ],
    simulados: [
      { titulo: 'QConcursos — Atualidades e Conhec. Gerais', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/atualidades' },
      { titulo: 'PCI Concursos — Simulados Conhec. Gerais', url: 'https://www.pciconcursos.com.br/simulados/conhecimentos-gerais' },
      { titulo: 'Gran Questões — Conhecimentos Gerais e Atualidades', url: 'https://questoes.grancursosonline.com.br/' },
      { titulo: 'TEC Concursos — Atualidades e Conhec. Gerais', url: 'https://www.tecconcursos.com.br/questoes' },
{ titulo: 'Estratégia Questões — Atualidades', url: 'https://concursos.estrategia.com/questoes/' }
    ]
  },
  {
    area: 'Informática & Técnico de Informática',
    cor: 'from-sky-500 to-blue-600',
    borda: 'border-sky-100',
    descricao: 'Windows, pacote Office, hardware, redes de computadores, manutenção e segurança.',
    conteudos: [
      { titulo: 'Fundação Bradesco — Cursos Gratuitos de TI', url: 'https://www.ev.org.br/' },
      { titulo: 'Suporte Microsoft — Guias de Word e Excel', url: 'https://support.microsoft.com/pt-br/office' },
      { titulo: 'CERT.br — Cartilha de Segurança para Internet', url: 'https://cartilha.cert.br/' },
      { titulo: 'Curso em Vídeo — Cursos Gratuitos de TI', url: 'https://www.cursoemvideo.com/' },
{ titulo: 'Canaltech — Tutoriais e Tecnologia', url: 'https://canaltech.com.br/' }
    ],
    simulados: [
      { titulo: 'QConcursos — Questões de Informática', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/informatica' },
      { titulo: 'PCI Concursos — Simulados de Informática', url: 'https://www.pciconcursos.com.br/simulados/informatica' },
      { titulo: 'Gran Questões — Informática e Redes', url: 'https://questoes.grancursosonline.com.br/' },
      { titulo: 'TEC Concursos — Questões de Informática', url: 'https://www.tecconcursos.com.br/questoes/materias/informatica' },
{ titulo: 'Estratégia Questões — Informática', url: 'https://concursos.estrategia.com/questoes/' }
    ]
  },
  {
    area: 'Controle Interno & Fiscal de Tributos',
    cor: 'from-emerald-600 to-teal-500',
    borda: 'border-emerald-100',
    descricao: 'Direito Administrativo, Lei nº 14.133/2021, LRF, Código Tributário Nacional e tributos municipais.',
    conteudos: [
      { titulo: 'Planalto — Lei nº 14.133/2021 (Licitações)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm' },
      { titulo: 'Planalto — Código Tributário Nacional (CTN)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm' },
      { titulo: 'Planalto — Lei de Responsabilidade Fiscal (LC 101/00)', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm' },
      { titulo: 'Planalto — Constituição Federal de 1988', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' },
{ titulo: 'Planalto — Lei nº 4.320/1964 (Finanças Públicas)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm' }
    ],
    simulados: [
      { titulo: 'QConcursos — Direito Administrativo', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/direito-direito-administrativo' },
      { titulo: 'QConcursos — Direito Tributário', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/direito-direito-tributario' },
      { titulo: 'Gran Questões — Controle Interno e Tributos', url: 'https://questoes.grancursosonline.com.br/' },
      { titulo: 'TEC Concursos — Direito Administrativo', url: 'https://www.tecconcursos.com.br/questoes/materias/direito-administrativo' },
{ titulo: 'PCI Concursos — Simulados Direito Adm. e Tributário', url: 'https://www.pciconcursos.com.br/simulados/' }
    ]
  },
  {
    area: 'Educação, Professores & Secretário Escolar',
    cor: 'from-purple-600 to-fuchsia-500',
    borda: 'border-purple-100',
    descricao: 'PEB I, Português, Matemática, Ciências, Música, Inglês, Ed. Física, Libras, Psicopedagogo e Secretário.',
    conteudos: [
      { titulo: 'Planalto — LDB (Lei nº 9.394/1996)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9394.htm' },
      { titulo: 'MEC — Portal da BNCC Oficial', url: 'https://basenacionalcomum.mec.gov.br/' },
      { titulo: 'Nova Escola — Planos e Conhec. Pedagógicos', url: 'https://novaescola.org.br/' },
      { titulo: 'Planalto — ECA (Lei nº 8.069/1990)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8069.htm' },
{ titulo: 'MEC — Portal do Ministério da Educação', url: 'https://www.gov.br/mec/pt-br' }
    ],
    simulados: [
      { titulo: 'QConcursos — Questões de Pedagogia', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/pedagogia' },
      { titulo: 'PCI Concursos — Simulados Pedagógicos', url: 'https://www.pciconcursos.com.br/simulados/conhecimentos-pedagogicos' },
      { titulo: 'Gran Questões — Pedagogia e LDB', url: 'https://questoes.grancursosonline.com.br/' },
      { titulo: 'TEC Concursos — Questões de Pedagogia', url: 'https://www.tecconcursos.com.br/questoes/materias/pedagogia' },
{ titulo: 'Estratégia Questões — Educação e LDB', url: 'https://concursos.estrategia.com/questoes/' }
    ]
  },
  {
    area: 'Saúde Pública & SUS (Todos da Saúde)',
    cor: 'from-rose-500 to-pink-600',
    borda: 'border-rose-100',
    descricao: 'Lei nº 8.080/90, Lei nº 8.142/90, Atenção Básica, políticas de saúde e vigilância sanitária.',
    conteudos: [
      { titulo: 'Planalto — Lei nº 8.080/1990 (SUS)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8080.htm' },
      { titulo: 'Planalto — Lei nº 8.142/1990', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8142.htm' },
      { titulo: 'UNA-SUS — Cursos Gratuitos em Saúde Pública', url: 'https://www.unasus.gov.br/' },
      { titulo: 'Ministério da Saúde — Portal Oficial', url: 'https://www.gov.br/saude/pt-br' },
{ titulo: 'Planalto — Decreto nº 7.508/2011 (Regulamentação do SUS)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/decreto/d7508.htm' }
    ],
    simulados: [
      { titulo: 'QConcursos — Saúde Pública / SUS', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/medicina-saude-publica' },
      { titulo: 'PCI Concursos — Simulados de SUS', url: 'https://www.pciconcursos.com.br/simulados/saude-publica' },
      { titulo: 'Gran Questões — Legislação do SUS', url: 'https://questoes.grancursosonline.com.br/' },
      { titulo: 'TEC Concursos — Saúde Pública e SUS', url: 'https://www.tecconcursos.com.br/questoes/materias/saude-publica' },
{ titulo: 'Estratégia Questões — Saúde Pública', url: 'https://concursos.estrategia.com/questoes/' }
    ]
  },
  {
    area: 'Odontologia, Farmácia & Nutrição',
    cor: 'from-pink-600 to-rose-500',
    borda: 'border-pink-100',
    descricao: 'Conhecimentos específicos para Odontólogo, Farmacêutico e Nutricionista.',
    conteudos: [
      { titulo: 'Ministério da Saúde — Saúde Bucal e Farmácia', url: 'https://www.gov.br/saude/pt-br' },
      { titulo: 'FNDE — Alimentação Escolar (PNAE)', url: 'https://www.gov.br/fnde/pt-br/acesso-a-informacao/acoes-e-programas/programas/pnae' },
      { titulo: 'ANVISA — Manuais e Legislação Sanitária', url: 'https://www.gov.br/anvisa/pt-br' },
      { titulo: 'BVS — Biblioteca Virtual em Saúde', url: 'https://bvsalud.org/' },
{ titulo: 'SciELO — Artigos Científicos em Saúde', url: 'https://www.scielo.br/' }
    ],
    simulados: [
      { titulo: 'QConcursos — Odontologia', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/odontologia' },
      { titulo: 'QConcursos — Farmácia', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/farmacia' },
      { titulo: 'QConcursos — Nutrição', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/nutricao' },
      { titulo: 'Gran Questões — Odontologia, Farmácia e Nutrição', url: 'https://questoes.grancursosonline.com.br/' },
{ titulo: 'PCI Concursos — Simulados Área da Saúde', url: 'https://www.pciconcursos.com.br/simulados/' }
    ]
  },
  {
    area: 'Psicologia, Assistência Social, Fono & TO',
    cor: 'from-fuchsia-600 to-purple-600',
    borda: 'border-fuchsia-100',
    descricao: 'Conteúdos para Psicólogo, Assistente Social, Fonoaudiólogo e Terapeuta Ocupacional.',
    conteudos: [
      { titulo: 'Planalto — LOAS (Lei nº 8.742/1993)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8742.htm' },
      { titulo: 'Planalto — ECA (Lei nº 8.069/1990)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8069.htm' },
      { titulo: 'CFP — Resoluções e Código de Ética (Psicologia)', url: 'https://site.cfp.org.br/' },
      { titulo: 'CFESS — Conselho Federal de Serviço Social', url: 'https://www.cfess.org.br/' },
{ titulo: 'CFFa — Conselho Federal de Fonoaudiologia', url: 'https://www.fonoaudiologia.org.br/' }
    ],
    simulados: [
      { titulo: 'QConcursos — Psicologia', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/psicologia' },
      { titulo: 'QConcursos — Serviço Social', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/servico-social' },
      { titulo: 'QConcursos — Fonoaudiologia', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/fonoaudiologia' },
      { titulo: 'Gran Questões — Psicologia e Serviço Social', url: 'https://questoes.grancursosonline.com.br/' },
{ titulo: 'TEC Concursos — Psicologia e Assistência Social', url: 'https://www.tecconcursos.com.br/questoes' }
    ]
  },
  {
    area: 'Meio Ambiente, Agricultura & Veterinária',
    cor: 'from-green-600 to-emerald-600',
    borda: 'border-green-100',
    descricao: 'Fiscal Ambiental, Técnico Ambiental, Técnico Agrícola e Médico Veterinário.',
    conteudos: [
      { titulo: 'Planalto — Código Florestal (Lei nº 12.651/2012)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651.htm' },
      { titulo: 'EMBRAPA — Conteúdos e Pesquisas Agrícolas', url: 'https://www.embrapa.br/' },
      { titulo: 'MMA — Política Nacional do Meio Ambiente', url: 'https://www.gov.br/mma/pt-br' },
      { titulo: 'IBAMA — Portal Oficial e Normas Ambientais', url: 'https://www.gov.br/ibama/pt-br' },
{ titulo: 'Planalto — Lei de Crimes Ambientais (Lei nº 9.605/1998)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9605.htm' }
    ],
    simulados: [
      { titulo: 'QConcursos — Engenharia Florestal e Ambiental', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/meio-ambiente' },
      { titulo: 'QConcursos — Medicina Veterinária', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/medicina-veterinaria' },
      { titulo: 'Gran Questões — Meio Ambiente e Agronomia', url: 'https://questoes.grancursosonline.com.br/' },
      { titulo: 'TEC Concursos — Meio Ambiente e Agronomia', url: 'https://www.tecconcursos.com.br/questoes' },
{ titulo: 'Estratégia Questões — Meio Ambiente e Veterinária', url: 'https://concursos.estrategia.com/questoes/' }
    ]
  },
  {
    area: 'Topógrafo & Gari (Fundamental/Técnico)',
    cor: 'from-slate-600 to-slate-800',
    borda: 'border-slate-200',
    descricao: 'Topografia, planimetria, altimetria, limpeza urbana, coleta seletiva e segurança no trabalho.',
    conteudos: [
      { titulo: 'IBGE — Manuais de Geociências e Topografia', url: 'https://www.ibge.gov.br/geociencias/' },
      { titulo: 'Planalto — Política de Resíduos Sólidos (Lei 12.305/10)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12305.htm' },
      { titulo: 'Gov.br — Normas de Segurança no Trabalho (NRs)', url: 'https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/seguranca-e-saude-no-trabalho/ctpp-nrs/normas-regulamentadoras-nrs' },
      { titulo: 'IBGE — Manuais e Normas Técnicas de Geodésia', url: 'https://www.ibge.gov.br/geociencias/metodos-e-outros-documentos-de-referencia/normas.html' },
{ titulo: 'Gov.br — Gestão de Resíduos Sólidos (MMA)', url: 'https://www.gov.br/mma/pt-br' }
    ],
    simulados: [
      { titulo: 'QConcursos — Topografia', url: 'https://www.qconcursos.com/questoes-de-concursos/disciplinas/engenharia-civil-topografia' },
      { titulo: 'PCI Concursos — Simulados Nível Fundamental', url: 'https://www.pciconcursos.com.br/simulados/' },
      { titulo: 'Gran Questões — Nível Fundamental e Técnico', url: 'https://questoes.grancursosonline.com.br/' },
      { titulo: 'TEC Concursos — Questões de Topografia e Engenharia', url: 'https://www.tecconcursos.com.br/questoes' },
{ titulo: 'Estratégia Questões — Nível Fundamental e Técnico', url: 'https://concursos.estrategia.com/questoes/' }
    ]
  },
  {
    area: 'Provas Anteriores da Banca UPA',
    cor: 'from-teal-600 to-emerald-600',
    borda: 'border-teal-100',
    descricao: 'Baixe provas e gabaritos anteriores aplicados pela Universidade Patativa do Assaré.',
    conteudos: [
      { titulo: 'Site Oficial — Univ. Patativa do Assaré', url: 'https://www.universidadepatativa.com.br' },
      { titulo: 'PCI Concursos — Provas Antigas (UPA)', url: 'https://www.pciconcursos.com.br/provas/universidade-patativa' },
      { titulo: 'Área do Candidato — Login de Inscrições UPA', url: 'https://candidato.selecoesupa.com/login' },
      { titulo: 'QConcursos — Provas e Editais da Banca UPA', url: 'https://www.qconcursos.com/questoes-de-concursos/provas' },
{ titulo: 'Estratégia Concursos — Notícias e Concursos', url: 'https://www.estrategiaconcursos.com.br/' }
    ],
    simulados: [
      { titulo: 'QConcursos — Questões da Banca UPA', url: 'https://www.qconcursos.com/questoes-de-concursos/bancas/upa' },
      { titulo: 'PCI Concursos — Todos os Simulados', url: 'https://www.pciconcursos.com.br/simulados/' },
      { titulo: 'Gran Questões — Simulados de Bancas Municipais', url: 'https://questoes.grancursosonline.com.br/' },
      { titulo: 'TEC Concursos — Questões de Bancas Municipais', url: 'https://www.tecconcursos.com.br/questoes' },
{ titulo: 'Estratégia Questões — Simulados para Concursos', url: 'https://concursos.estrategia.com/questoes/' }
    ]
  }
];

// ================= COMPONENTE PRINCIPAL (LAYOUT V11 - FULL SCREEN DESKTOP) =================

export default function App() {
  // Conta quantos dias faltam para a prova (21/02/2027)
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const dataProva = new Date(2027, 1, 21); // Mês 1 = Fevereiro (em programação começa do 0!)
  const diferencaMs = dataProva - hoje;
  const diasParaProva = Math.max(0, Math.ceil(diferencaMs / (1000 * 60 * 60 * 24)));
  const [aba, setAba] = useState('guia');
  const [buscaVaga, setBuscaVaga] = useState('');
  const [filtroNivel, setFiltroNivel] = useState('Todos');

// Controle do tutorial de boas-vindas (aparece só no primeiro acesso)
  const [mostrarTutorial, setMostrarTutorial] = useState(false);
  const [passoTutorial, setPassoTutorial] = useState(0);

  const passosTutorial = [
    {
      icone: '👋',
      titulo: 'Bem-vindo ao Aprova Quiterianópolis!',
      texto:
        'Preparamos este guia rápido de 1 minuto para você aproveitar ao máximo todos os recursos gratuitos do portal para o Edital nº 001/2026.',
    },
    {
      icone: '📅',
      titulo: 'Edital, Datas & Vagas',
      texto:
        'Na tela inicial você vê o cronograma oficial, a contagem regressiva para a prova, o download do edital em PDF, o checklist do dia da prova e os últimos avisos da banca.',
    },
    {
      icone: '📋',
      titulo: 'Edital Verticalizado',
      texto:
        'Escolha o seu cargo no seletor em destaque para acompanhar cada matéria do conteúdo programático e marcar o que já estudou.',
    },
    {
      icone: '📚',
      titulo: 'Links, Materiais & Apostilas',
      texto:
        'Acesse apostilas em PDF gratuitas e uma seleção de links de estudo e plataformas de questões organizados por área de conhecimento.',
    },
    {
      icone: '🧠',
      titulo: 'Simulados, Flashcards & Pomodoro',
      texto:
        'Teste seus conhecimentos com questões no estilo da banca, revise conceitos-chave nos flashcards e use o cronômetro Pomodoro para manter o foco nos estudos.',
    },
  ];

  useEffect(() => {
    const jaViuTutorial = localStorage.getItem('aprova_quiterianopolis_tutorial_v1');
    if (!jaViuTutorial) {
      setMostrarTutorial(true);
    }
  }, []);

  const fecharTutorial = () => {
    localStorage.setItem('aprova_quiterianopolis_tutorial_v1', 'true');
    setMostrarTutorial(false);
  };

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const root = document.getElementById('root');

    html.style.width = '100%';
    html.style.maxWidth = '100%';
    html.style.margin = '0';
    html.style.padding = '0';

    body.style.width = '100%';
    body.style.maxWidth = '100%';
    body.style.margin = '0';
    body.style.padding = '0';
    body.style.display = 'block';
    body.style.backgroundColor = '#f8fafc';

    if (root) {
      root.style.width = '100%';
      root.style.maxWidth = '100%';
      root.style.margin = '0';
      root.style.padding = '0';
    }
  }, []);

  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [mostrarGuiaIOS, setMostrarGuiaIOS] = useState(false);
  const [mostrarPix, setMostrarPix] = useState(false);
  const [pixCopiado, setPixCopiado] = useState(false);

  const handleCopiarPix = async () => {
    try {
      await navigator.clipboard.writeText(PIX_INFO.chave);
      setPixCopiado(true);
      setTimeout(() => setPixCopiado(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PIX_INFO.chave;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setPixCopiado(true);
      setTimeout(() => setPixCopiado(false), 2500);
    }
  };
  const [appInstalado, setAppInstalado] = useState(false);

  useEffect(() => {
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (isStandalone) {
      setAppInstalado(true);
      return;
    }

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setAppInstalado(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstalarApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setAppInstalado(true);
      }
      setDeferredPrompt(null);
    } else {
      setMostrarGuiaIOS(true);
    }
  };

  const [cargoId, setCargoId] = useState(() => {
    return localStorage.getItem('aprova_qt_cargo_id') || 'assistente-controle-interno';
  });

  useEffect(() => {
    localStorage.setItem('aprova_qt_cargo_id', cargoId);
  }, [cargoId]);

  const cargoAtual = useMemo(
    () => CARGOS_CONTEUDOS.find((c) => c.id === cargoId) || CARGOS_CONTEUDOS[0],
    [cargoId]
  );

  const disciplinasDoCargo = useMemo(() => {
    const comuns = CONTEUDOS_COMUNS[cargoAtual.nivel] || [];
    const especificos = {
      id: `esp-${cargoAtual.id}`,
      disciplina: `Conhecimentos Específicos — ${cargoAtual.cargo} (10 questões)`,
      topicos: cargoAtual.topicos
    };
    return [...comuns, especificos];
  }, [cargoAtual]);

  const [checks, setChecks] = useState(() => {
    const salvo = localStorage.getItem('aprova_qt_checks_v3');
    return salvo ? JSON.parse(salvo) : {};
  });

  useEffect(() => {
    localStorage.setItem('aprova_qt_checks_v3', JSON.stringify(checks));
  }, [checks]);

  const alternarCheck = (discId, idxTopico, campo) => {
    const chave = `${cargoAtual.id}:${discId}:${idxTopico}:${campo}`;
    setChecks((prev) => ({ ...prev, [chave]: !prev[chave] }));
  };

  const progressoEdital = useMemo(() => {
    let total = 0;
    let concluidos = 0;
    disciplinasDoCargo.forEach((d) => {
      d.topicos.forEach((_, idx) => {
        ['lido', 'resumido', 'revisado'].forEach((campo) => {
          total += 1;
          if (checks[`${cargoAtual.id}:${d.id}:${idx}:${campo}`]) concluidos += 1;
        });
      });
    });
    return total > 0 ? Math.round((concluidos / total) * 100) : 0;
  }, [disciplinasDoCargo, checks, cargoAtual.id]);

  const [respostas, setRespostas] = useState(() => {
    const salvo = localStorage.getItem('aprova_qt_respostas');
    return salvo ? JSON.parse(salvo) : {};
  });

  useEffect(() => {
    localStorage.setItem('aprova_qt_respostas', JSON.stringify(respostas));
  }, [respostas]);

  const statsSimulado = useMemo(() => {
    const respondidas = Object.keys(respostas).length;
    const acertos = QUESTOES.filter((q) => respostas[q.id] === q.correta).length;
    const taxa = respondidas > 0 ? Math.round((acertos / respondidas) * 100) : 0;
    return { respondidas, acertos, taxa };
  }, [respostas]);

  const [indiceCard, setIndiceCard] = useState(0);
  const [virado, setVirado] = useState(false);

  const [segundos, setSegundos] = useState(50 * 60);
  const [ativo, setAtivo] = useState(false);
  const [modoPausa, setModoPausa] = useState(false);

  useEffect(() => {
    let timer = null;
    if (ativo && segundos > 0) {
      timer = setInterval(() => setSegundos((s) => s - 1), 1000);
    } else if (segundos === 0) {
      setAtivo(false);
    }
    return () => clearInterval(timer);
  }, [ativo, segundos]);

  const formatarTempo = (totalSeg) => {
    const min = Math.floor(totalSeg / 60).toString().padStart(2, '0');
    const seg = (totalSeg % 60).toString().padStart(2, '0');
    return `${min}:${seg}`;
  };

  const vagasFiltradas = useMemo(() => {
    return VAGAS_EDITAL.filter((v) => {
      const matchNivel = filtroNivel === 'Todos' || v.nivel.includes(filtroNivel);
      const termo = buscaVaga.toLowerCase();
      const matchTexto =
        v.cargo.toLowerCase().includes(termo) ||
        v.area.toLowerCase().includes(termo) ||
        v.quadro.toLowerCase().includes(termo);
      return matchNivel && matchTexto;
    });
  }, [buscaVaga, filtroNivel]);

  const coresDisciplina = [
    'from-blue-600 to-cyan-500',
    'from-purple-600 to-fuchsia-500',
    'from-emerald-600 to-teal-500',
    'from-amber-500 to-orange-500'
  ];

  const estilosCheck = {
    lido: 'bg-sky-500 text-white border-sky-400 shadow-sm',
    resumido: 'bg-violet-600 text-white border-violet-500 shadow-sm',
    revisado: 'bg-emerald-500 text-white border-emerald-400 shadow-sm'
  };

  const navAbas = [
    { id: 'guia', label: 'Edital, Datas & Vagas', icon: FileText, ativoCls: 'from-blue-600 to-indigo-600' },
    { id: 'edital', label: 'Edital Verticalizado', icon: BookOpen, ativoCls: 'from-emerald-500 to-teal-600' },
    { id: 'simulado', label: 'Simulados', icon: CheckCircle2, ativoCls: 'from-violet-600 to-purple-600' },
    { id: 'materiais', label: 'Links & Materiais', icon: ExternalLink, ativoCls: 'from-cyan-500 to-blue-600' },
    { id: 'flashcards', label: 'Flashcards', icon: Layers, ativoCls: 'from-amber-500 to-orange-500' },
    { id: 'pomodoro', label: 'Pomodoro', icon: Clock, ativoCls: 'from-rose-500 to-pink-600' }
  ];

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-800 font-sans flex flex-col">
      <header className="sticky top-0 z-40 w-full bg-gradient-to-r bg-[#173B75] text-white shadow-md">
        <div className="w-full px-4 sm:px-6 lg:px-10 h-28 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <img
              src="/logo.png"
              alt="Logo Aprova Quiterianópolis"
              className="w-24 h-24 sm:w-28 sm:h-28 object-contain shrink-0"
            />
            <div className="leading-tight">
              <h1
             className="text-3xl sm:text-4xl xl:text-5xl font-normal tracking-wide text-white whitespace-nowrap leading-none"
             style={{
               fontFamily: "'Great Vibes', cursive",
               textShadow: '2px 2px 4px rgba(15, 23, 42, 0.45)'
             }}
           >
             Aprova <span className="text-amber-300">Quiterianópolis</span>
           </h1>
              <p className="text-[11px] font-medium text-blue-100 mt-0.5 whitespace-nowrap">
                Edital nº 001/2026 - Retificado (Aditivo nº 01/2026) • Banca UPA
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs whitespace-nowrap">
              <Calendar className="w-3.5 h-3.5 text-amber-300" />
              <span className="text-blue-100">Prova:</span>
              <span className="font-bold text-white">21/02/2027</span>
            </div>
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs whitespace-nowrap">
              <BarChart3 className="w-3.5 h-3.5 text-emerald-300" />
              <span className="text-blue-100">Edital:</span>
              <span className="font-bold text-white">{progressoEdital}%</span>
            </div>
            {!appInstalado && (
              <button
                onClick={handleInstalarApp}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs shadow whitespace-nowrap transition hover:scale-105 cursor-pointer"
                title="Instalar aplicativo na tela inicial"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Instalar App</span>
                <span className="sm:hidden">App</span>
              </button>
            )}
            <button
              onClick={() => setMostrarPix(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs shadow whitespace-nowrap transition hover:scale-105 cursor-pointer"
              title="Apoiar o projeto via Pix"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span className="hidden sm:inline">Apoiar (Pix)</span>
              <span className="sm:hidden">Pix</span>
            </button>
            <a
              href="https://universidadepatativa.com.br/site/concurso-publico-prefeitura-municipal-de-quiterianopolis-ce-edital-001-2026/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F4B942] hover:bg-[#e5aa35] text-slate-900 font-extrabold text-xs shadow whitespace-nowrap transition hover:scale-105"
            >
              <span>Inscrever-se</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="w-full bg-white border-b border-slate-200 shadow-sm">
          <div className="w-full px-4 sm:px-6 lg:px-10">
            <nav className="flex items-center gap-1.5 py-2 overflow-x-auto no-scrollbar">
              {navAbas.map((item) => {
                const Icon = item.icon;
                const selecionado = aba === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setAba(item.id)}
                    className={`flex-1 min-w-fit flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                      selecionado
                        ? `bg-gradient-to-r ${item.ativoCls} text-white shadow`
                        : 'text-slate-600 hover:text-indigo-700 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full px-4 sm:px-6 lg:px-10 py-6 space-y-6">
        {aba === 'guia' && (
          <div className="space-y-6">
            {/* ================= 4 CARDS COLORIDOS (PADRONIZADOS) ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {/* Card 1 — Azul: Inscrições */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-5 shadow-md flex flex-col items-center justify-between text-center gap-3 min-h-[180px]">
          <span className="inline-block bg-black/20 px-4 py-1 rounded-full shadow-sm text-sm font-bold uppercase tracking-wider text-blue-100 underline underline-offset-4">
  Inscrições Online
</span>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold leading-tight">
              11/12/26 a 10/01/27
            </p>
            <p className="text-sm font-medium text-blue-100 mt-1">
              Boleto até 11/01/2027
            </p>
          </div>
          <a
            href="https://candidato.selecoesupa.com/login"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 hover:bg-blue-50 font-bold text-sm px-5 py-2.5 rounded-xl shadow transition hover:scale-105"
          >
            <span>Fazer Inscrição</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Card 2 — Laranja: Prova Objetiva */}
        <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-2xl p-5 shadow-md flex flex-col items-center justify-between text-center gap-3 min-h-[180px]">
          <span className="inline-block bg-black/20 px-4 py-1 rounded-full shadow-sm text-sm font-bold uppercase tracking-wider text-amber-100 underline underline-offset-4">
  Prova Objetiva
</span>
          <p className="text-2xl sm:text-3xl font-extrabold leading-tight">
            21/02/2027
          </p>
          <span className="inline-block bg-white/20 backdrop-blur-sm text-white font-bold text-sm px-5 py-2.5 rounded-xl">
            30 questões • 3h • Mín. 60%
          <p className="text-sm font-extrabold bg-black/20 px-4 py-1 rounded-full shadow-sm">
            {diasParaProva === 0
              ? 'É hoje o grande dia!'
              : `Faltam ${diasParaProva} ${diasParaProva === 1 ? 'dia' : 'dias'}`}
          </p>
          </span>
        </div>

        {/* Card 3 — Roxo: Taxas de Inscrição */}
        <div className="bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white rounded-2xl p-5 shadow-md flex flex-col items-center justify-between text-center gap-3 min-h-[180px]">
          <span className="inline-block bg-black/20 px-4 py-1 rounded-full shadow-sm text-sm font-bold uppercase tracking-wider text-purple-100 underline underline-offset-4">
  Taxas de Inscrição
</span>
          <div className="space-y-1 text-lg sm:text-xl font-bold leading-snug my-auto">
            <p>
              Fundamental: <span className="text-amber-300 font-extrabold">R$ 100,00</span>
            </p>
            <p>
              Médio / Técnico: <span className="text-amber-300 font-extrabold">R$ 120,00</span>
            </p>
            <p>
              Superior: <span className="text-amber-300 font-extrabold">R$ 150,00</span>
            </p>
          </div>
        </div>

        {/* Card 4 — Verde: 2ª Etapa (Prova de Títulos) */}
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-2xl p-5 shadow-md flex flex-col items-center justify-between text-center gap-3 min-h-[180px]">
          <span className="inline-block bg-black/20 px-4 py-1 rounded-full shadow-sm text-sm font-bold uppercase tracking-wider text-emerald-100 underline underline-offset-4">
            2ª Etapa • Títulos
          </span>
          <p className="text-2xl sm:text-3xl font-extrabold leading-tight">
            22 e 23/03/2027
          </p>
          <span className="inline-block bg-white/20 backdrop-blur-sm text-white font-bold text-sm px-5 py-2.5 rounded-xl">
            Nível Superior • Máx. 4,00 pts
          </span>
        </div>
      </div>

            {/* ================= BOTÃO DOWNLOAD DO EDITAL EM PDF ================= */}
      <div className="bg-gradient-to-r from-indigo-700 via-blue-700 to-blue-600 rounded-2xl p-4 sm:p-5 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
            Documento Oficial • Edital nº 001/2026
          </p>
          <h3 className="text-base sm:text-lg font-extrabold text-white mt-0.5">
            Edital Completo em PDF (Retificado — Banca UPA)
          </h3>
        </div>
        <a
          href="/edital-001-2026.pdf"
          download
          className="inline-flex items-center justify-center gap-2 bg-[#F4B942] hover:bg-[#e5aa35] text-slate-900 font-extrabold text-sm sm:text-base px-6 py-3 rounded-xl shadow transition hover:scale-105 shrink-0"
        >
          <span>📄 Baixar Edital em PDF</span>
        </a>
      </div>
            {/* ================= CHECKLIST PARA O DIA DA PROVA ================= */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm mb-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl">✅</span>
          <h3 className="text-base sm:text-lg font-extrabold text-slate-800">
            Checklist para o Dia da Prova (21/02/2027)
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-slate-700">
          <div className="flex items-start gap-2 bg-slate-50 border border-slate-200 rounded-xl p-3">
            <span className="text-emerald-600 font-bold">✓</span>
            <span><strong>Documento oficial com foto</strong> (RG, CNH ou equivalente original)</span>
          </div>
          <div className="flex items-start gap-2 bg-slate-50 border border-slate-200 rounded-xl p-3">
            <span className="text-emerald-600 font-bold">✓</span>
            <span><strong>Comprovante de inscrição</strong> (impresso ou salvo no celular)</span>
          </div>
          <div className="flex items-start gap-2 bg-slate-50 border border-slate-200 rounded-xl p-3">
            <span className="text-emerald-600 font-bold">✓</span>
            <span><strong>Caneta esferográfica transparente</strong> (tinta azul ou preta)</span>
          </div>
          <div className="flex items-start gap-2 bg-slate-50 border border-slate-200 rounded-xl p-3">
            <span className="text-emerald-600 font-bold">✓</span>
            <span><strong>Chegue com antecedência</strong> (confira o horário e local no cartão da banca)</span>
          </div>
        </div>
      </div>

     {/* ================= WHATSAPP + AVISOS (COMPACTO LADO A LADO) ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-5">
        {/* Bloco 1 — Compartilhar no WhatsApp */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-center sm:text-left">
            <h3 className="text-sm font-extrabold text-emerald-900">
              Conhece alguém que vai fazer o concurso?
            </h3>
            <p className="text-xs text-emerald-700">
              Compartilhe o Aprova Quiterianópolis nos seus grupos!
            </p>
          </div>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              'Olha esse site gratuito para estudar para o Concurso de Quiterianópolis (Edital 001/2026): ' +
                window.location.href
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 bg-[#0D9970] hover:bg-[#0b8560] text-white font-bold text-xs px-4 py-2 rounded-lg shadow-sm transition hover:scale-105 shrink-0"
          >
            <span>📲 Compartilhar</span>
          </a>
        </div>

        {/* Bloco 2 — Últimos Avisos & Retificações */}
        <div className="bg-amber-50 border-l-4 border-amber-500 rounded-xl px-4 py-3 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-base">📢</span>
            <h3 className="text-xs sm:text-sm font-extrabold text-amber-900 uppercase tracking-wide">
              Últimos Avisos & Retificações
            </h3>
          </div>
          <ul className="space-y-0.5 text-xs text-amber-900 leading-snug">
            <li>
              <strong>• Inscrições:</strong> 11/12/2026 a 10/01/2027 (boleto até 11/01/2027).
            </li>
            <li>
              <strong>• Edital 001/2026:</strong> Acompanhe o portal da UPA para retificações.
            </li>
          </ul>
        </div>
      </div>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="px-5 py-4 bg-gradient-to-r from-indigo-700 to-blue-600 text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-amber-300" />
                  <h2 className="font-bold text-sm sm:text-base">Cronograma Oficial (Anexo I)</h2>
                </div>
                <div className="divide-y divide-slate-100 max-h-[460px] overflow-y-auto">
                  {CRONOGRAMA_EDITAL.map((item, idx) => (
                    <div
                      key={idx}
                      className={`px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm ${
                        item.destaque
                          ? 'bg-emerald-50 border-l-4 border-emerald-500'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`font-mono font-bold whitespace-nowrap px-2.5 py-1 rounded-md w-fit ${
                          item.destaque
                            ? 'bg-emerald-600 text-white'
                            : 'bg-indigo-50 text-indigo-700'
                        }`}
                      >
                        {item.data}
                      </span>
                      <span className={`sm:text-right ${item.destaque ? 'font-bold text-emerald-900' : 'text-slate-700'}`}>
                        {item.evento}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col">
                <div className="px-5 py-4 bg-gradient-to-r from-purple-700 to-fuchsia-600 text-white">
                  <h3 className="font-bold text-sm sm:text-base">2ª Etapa — Prova de Títulos</h3>
                  <p className="text-[11px] text-purple-100 mt-0.5">Somente Nível Superior • Máx. 4,00 pts</p>
                </div>
                <div className="p-5 space-y-3 flex-1">
                  <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <strong>Entrega presencial:</strong> 22 e 23/03/2027 (09h às 15h) na Prefeitura Municipal (Av. Laurindo Gomes, nº 152, Centro).
                  </p>
                  <div className="space-y-2.5">
                    {INFO_EDITAL.provaTitulos.itens.map((t, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-100 flex items-center justify-between gap-2 text-xs"
                      >
                        <p className="text-slate-700 font-semibold">{t.titulo}</p>
                        <p className="font-extrabold text-purple-700 whitespace-nowrap">{t.valor}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="px-5 py-4 bg-gradient-to-r from-teal-700 to-emerald-600 text-white flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-amber-200" />
                  <h2 className="font-bold text-sm sm:text-base">Vagas por Secretaria e Lotação (Quadros A a S • Retificado)</h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={buscaVaga}
                      onChange={(e) => setBuscaVaga(e.target.value)}
                      placeholder="Buscar cargo ou distrito..."
                      className="pl-8 pr-3 py-2 rounded-lg bg-white text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-300 w-56"
                    />
                  </div>
                  <select
                    value={filtroNivel}
                    onChange={(e) => setFiltroNivel(e.target.value)}
                    className="px-3 py-2 rounded-lg bg-white text-xs text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-300"
                  >
                    <option value="Todos">Todos os Níveis</option>
                    <option value="Fundamental">Fundamental</option>
                    <option value="Médio">Médio / Técnico</option>
                    <option value="Superior">Superior</option>
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-100 text-slate-600 uppercase text-[11px] tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="px-5 py-3">Área / Lotação</th>
                      <th className="px-5 py-3">Cargo(s)</th>
                      <th className="px-5 py-3">Nível</th>
                      <th className="px-5 py-3 text-center">Vagas</th>
                      <th className="px-5 py-3 text-center">CR</th>
                      <th className="px-5 py-3">CH</th>
                      <th className="px-5 py-3">Vencimento</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {vagasFiltradas.map((v, i) => (
                      <tr key={i} className="hover:bg-blue-50/50 transition-colors">
                        <td className="px-5 py-3 font-semibold text-teal-700 whitespace-nowrap">
                          <MapPin className="w-3.5 h-3.5 inline mr-1 opacity-75" />
                          {v.area}
                        </td>
                        <td className="px-5 py-3 text-slate-900 font-bold">{v.cargo}</td>
                        <td className="px-5 py-3">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap ${
                              v.nivel.includes('Superior')
                                ? 'bg-purple-100 text-purple-700'
                                : v.nivel.includes('Médio')
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {v.nivel}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-center font-extrabold text-indigo-700">{v.vagas}</td>
                        <td className="px-5 py-3 text-center text-slate-500 font-semibold">{v.cr}</td>
                        <td className="px-5 py-3 text-slate-600">{v.ch}</td>
                        <td className="px-5 py-3 text-emerald-700 font-extrabold whitespace-nowrap">{v.salario}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {aba === 'edital' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-lg font-extrabold text-slate-800 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-500" />
                  Edital Verticalizado por Cargo
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Escolha seu cargo para carregar o programa oficial do Anexo III (seu progresso fica salvo automaticamente).
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex flex-col gap-1.5 w-full sm:w-96">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              👇 Clique aqui para escolher seu cargo:
            </span>
            <select
              value={cargoId}
              onChange={(e) => setCargoId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border-2 border-emerald-500 text-slate-900 text-sm font-bold shadow-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
            >
              {CARGOS_CONTEUDOS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.cargo} ({c.nivel} • {c.area})
                </option>
              ))}
            </select>
          </div>

                <div className="w-full sm:w-52 shrink-0">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600 font-semibold">Conclusão Geral</span>
                    <span className="font-extrabold text-emerald-600">{progressoEdital}%</span>
                  </div>
                  <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 via-teal-500 to-emerald-500 transition-all duration-300"
                      style={{ width: `${progressoEdital}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {disciplinasDoCargo.map((disc, dIdx) => (
                <div key={disc.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                  <div
                    className={`px-5 py-3.5 bg-gradient-to-r ${
                      coresDisciplina[dIdx % coresDisciplina.length]
                    } text-white flex items-center justify-between`}
                  >
                    <span className="font-bold text-sm">{disc.disciplina}</span>
                    <span className="text-xs bg-white/20 px-2.5 py-0.5 rounded-full font-semibold whitespace-nowrap">
                      {disc.topicos.length} tópicos
                    </span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {disc.topicos.map((titulo, idx) => (
                      <div
                        key={idx}
                        className="px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50 transition-colors"
                      >
                        <span className="text-xs sm:text-sm font-medium text-slate-700">{titulo}</span>
                        <div className="flex items-center gap-1.5 text-xs shrink-0">
                          {['lido', 'resumido', 'revisado'].map((campo) => {
                            const marcado = !!checks[`${cargoAtual.id}:${disc.id}:${idx}:${campo}`];
                            return (
                              <button
                                key={campo}
                                onClick={() => alternarCheck(disc.id, idx, campo)}
                                className={`px-2.5 py-1 rounded-lg border font-bold capitalize transition-all cursor-pointer ${
                                  marcado
                                    ? estilosCheck[campo]
                                    : 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200'
                                }`}
                              >
                                {marcado ? '✓ ' : ''}
                                {campo}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {aba === 'simulado' && (
          <div className="space-y-5">
            <div className="bg-gradient-to-r from-violet-700 to-purple-600 text-white rounded-2xl p-4 flex items-center justify-between text-xs sm:text-sm shadow">
              <span>
                Desempenho:{' '}
                <strong className="text-amber-300">
                  {statsSimulado.acertos}/{statsSimulado.respondidas} acertos
                </strong>{' '}
                ({statsSimulado.taxa}%)
              </span>
              <button
                onClick={() => setRespostas({})}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 font-bold transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Limpar Respostas
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
              {QUESTOES.map((q, idx) => {
                const resp = respostas[q.id];
                const jaRespondeu = resp !== undefined;
                return (
                  <div key={q.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm flex flex-col">
                    <span className="inline-block w-fit text-xs px-3 py-1 rounded-full bg-purple-100 text-purple-700 font-extrabold">
                      Questão {idx + 1} • {q.disciplina}
                    </span>
                    <p className="text-sm font-semibold text-slate-800">{q.enunciado}</p>
                    <div className="grid gap-2 mt-auto">
                      {q.alternativas.map((alt, i) => (
                        <button
                          key={i}
                          disabled={jaRespondeu}
                          onClick={() => setRespostas((p) => ({ ...p, [q.id]: i }))}
                          className={`text-left p-3 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                            jaRespondeu
                              ? i === q.correta
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold'
                                : i === resp
                                ? 'bg-rose-50 border-rose-500 text-rose-800 font-bold'
                                : 'bg-slate-50 border-slate-200 text-slate-400'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-purple-400 hover:bg-purple-50'
                          }`}
                        >
                          <strong className="mr-1">{String.fromCharCode(65 + i)})</strong> {alt}
                        </button>
                      ))}
                    </div>
                    {jaRespondeu && (
                      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-slate-700">
                        <strong className="text-amber-700">Comentário:</strong> {q.comentario}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {aba === 'materiais' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <h2 className="text-lg font-extrabold text-slate-800 flex items-center gap-2">
                <ExternalLink className="w-5 h-5 text-cyan-600" />
                Links de Estudo e Simulados por Área
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Seleção de portais gratuitos, leis oficiais, provas anteriores da banca UPA e simulados organizados por disciplina.
              </p>
            {/* ================= APOSTILAS EM PDF PARA DOWNLOAD ================= */}
          <div className="mt-8 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 rounded-2xl p-5 sm:p-6 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-amber-900 bg-amber-300 px-2.5 py-0.5 rounded-full mb-1.5">
                  Material Gratuito • Download Direto
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  Apostilas em PDF para Download
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                  {
                    titulo: 'Aulão de Raciocínio Lógico',
                    desc: 'Conteúdo e resoluções comentadas (1,2 MB).',
                    arquivo: '/apostilas/raciocinio-logico.pdf'
                  },
                  {
                    titulo: 'Matemática Básica',
                    desc: 'Fundamentos essenciais para a prova (483 KB).',
                    arquivo: '/apostilas/mtmbasica.pdf'
                  },
                  {
                    titulo: 'Questões de Português',
                    desc: 'Caderno de questões de concurso (953 KB).',
                    arquivo: '/apostilas/portugues.pdf'
                  },
                  {
                    titulo: 'Professor Pedagogo (PR 2022)',
                    desc: 'Prova e gabarito oficial — PSS nº 30/2022 (Paraná).',
                    arquivo: '/apostilas/prova-professor-pedagogo-pr-2022.pdf',
                    gabarito: '/apostilas/gabarito-professor-pedagogo-pr-2022.pdf'
                  },
                  {
                    titulo: 'PEB II • Língua Portuguesa (SP 2025)',
                    desc: 'Prova e gabarito — PS 03/2025 (Cerquilho/SP • AvançaSP).',
                    arquivo: '/apostilas/prova-peb-ii-lingua-portuguesa-cerquilho-2025.pdf',
                    gabarito: '/apostilas/gabarito-peb-ii-lingua-portuguesa-cerquilho-2025.pdf'
                  },
                  {
                    titulo: 'PEB II • Matemática (SP 2025)',
                    desc: 'Prova e gabarito — PS 03/2025 (Cerquilho/SP • AvançaSP).',
                    arquivo: '/apostilas/prova-peb-ii-matematica-cerquilho-2025.pdf',
                    gabarito: '/apostilas/gabarito-peb-ii-matematica-cerquilho-2025.pdf'
                  },
                  {
                    titulo: 'Odontólogo • TAE (IFCE 2026)',
                    desc: 'Prova 02 (Nível Superior) e gabarito — Edital nº 02/2026.',
                    arquivo: '/apostilas/prova-odontologo-ifce-2026.pdf',
                    gabarito: '/apostilas/gabarito-odontologo-ifce-2026.pdf'
                  },
                  {
                    titulo: 'Caderno de Questões • Banca UPA',
                    desc: 'Material completo com gabarito incluído no próprio PDF.',
                    arquivo: '/apostilas/caderno-questoes-upa.pdf'
                  }
                ].map((apostila) => (
                  <div
                    key={apostila.titulo}
                    className="bg-white/95 hover:bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg transition hover:-translate-y-0.5 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm sm:text-base">
                        {apostila.titulo}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">
                        {apostila.desc}
                      </p>
                    </div>

                    {apostila.gabarito ? (
                      <div className="flex gap-2">
                        <a
                          href={apostila.arquivo}
                          download
                          className="flex-1 inline-flex items-center justify-center px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 text-xs font-extrabold shadow-sm transition cursor-pointer"
                        >
                          Baixar Prova
                        </a>
                        <a
                          href={apostila.gabarito}
                          download
                          className="flex-1 inline-flex items-center justify-center px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition cursor-pointer"
                        >
                          Gabarito
                        </a>
                      </div>
                    ) : (
                      <a
                        href={apostila.arquivo}
                        download
                        className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 text-xs font-extrabold shadow-sm transition cursor-pointer"
                      >
                        Baixar PDF
                      </a>
                    )}
                  </div>
                ))}
            </div>
          </div>
            
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {LINKS_ESTUDO_POR_AREA.map((item, idx) => (
                <div
                  key={idx}
                  className={`bg-white border ${item.borda} rounded-2xl overflow-hidden shadow-sm flex flex-col`}
                >
                  <div className={`px-5 py-3.5 bg-gradient-to-r ${item.cor} text-white`}>
                    <h3 className="font-extrabold text-sm">{item.area}</h3>
                    <p className="text-[11px] text-white/90 mt-0.5">{item.descricao}</p>
                  </div>

                  <div className="p-4 space-y-4 flex-1">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-extrabold text-slate-500 mb-2">
                        Conteúdos para Estudar
                      </p>
                      <div className="space-y-2">
                        {item.conteudos.map((link, i) => (
                          <a
                            key={i}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 hover:bg-blue-50 hover:border-blue-300 text-xs font-semibold text-slate-700 hover:text-blue-700 transition-colors"
                          >
                            <span>{link.titulo}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70" />
                          </a>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-extrabold text-slate-500 mb-2">
                        Simulados e Questões
                      </p>
                      <div className="space-y-2">
                        {item.simulados.map((link, i) => (
                          <a
                            key={i}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-emerald-50/70 border border-emerald-200 hover:bg-emerald-100 hover:border-emerald-400 text-xs font-semibold text-emerald-800 transition-colors"
                          >
                            <span>{link.titulo}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {aba === 'flashcards' && (
          <div className="max-w-2xl mx-auto py-8 space-y-6">
            <div
              onClick={() => setVirado(!virado)}
              className={`cursor-pointer min-h-[280px] rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-lg transition-all transform hover:scale-[1.01] text-white ${
                virado
                  ? 'bg-gradient-to-br from-emerald-500 to-teal-600'
                  : 'bg-gradient-to-br from-amber-500 to-orange-500'
              }`}
            >
              <span className="text-xs uppercase tracking-wider font-extrabold bg-white/25 px-3 py-1 rounded-full mb-4">
                {FLASHCARDS[indiceCard].disciplina} • {virado ? 'RESPOSTA' : 'PERGUNTA (clique para virar)'}
              </span>
              <p className="text-2xl font-bold leading-relaxed">
                {virado ? FLASHCARDS[indiceCard].verso : FLASHCARDS[indiceCard].frente}
              </p>
            </div>
            <div className="flex items-center justify-between">
              <button
                onClick={() => {
                  setVirado(false);
                  setIndiceCard((i) => (i > 0 ? i - 1 : FLASHCARDS.length - 1));
                }}
                className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold flex items-center gap-1 shadow-sm hover:bg-slate-50 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Anterior
              </button>
              <span className="text-xs font-bold text-slate-600 bg-white px-4 py-1.5 rounded-full border border-slate-200">
                {indiceCard + 1} / {FLASHCARDS.length}
              </span>
              <button
                onClick={() => {
                  setVirado(false);
                  setIndiceCard((i) => (i < FLASHCARDS.length - 1 ? i + 1 : 0));
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold flex items-center gap-1 shadow hover:opacity-95 cursor-pointer"
              >
                Próximo <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* ================= ORIENTAÇÕES DOS FLASHCARDS ================= */}
      <div className="max-w-2xl mx-auto mt-6 bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">💡</span>
          <h3 className="text-sm font-extrabold text-amber-900 uppercase tracking-wide">
            Como usar os Flashcards para memorizar mais rápido
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-amber-900">
          <div className="bg-white/80 border border-amber-200 rounded-xl p-3">
            <strong className="block text-amber-700 mb-1">1. Leia e pense</strong>
            Tente responder à pergunta mentalmente ou em voz alta antes de virar o card.
          </div>
          <div className="bg-white/80 border border-amber-200 rounded-xl p-3">
            <strong className="block text-amber-700 mb-1">2. Clique para virar</strong>
            Toque ou clique em qualquer lugar do card laranja para revelar a resposta correta.
          </div>
          <div className="bg-white/80 border border-amber-200 rounded-xl p-3">
            <strong className="block text-amber-700 mb-1">3. Avance e revise</strong>
            Use os botões <strong>Anterior</strong> e <strong>Próximo</strong> para revisar todos os 12 cards do edital.
          </div>
        </div>
      </div>
          </div>
        )}

        {aba === 'pomodoro' && (
          <div className="max-w-lg mx-auto my-8 bg-white border border-slate-200 rounded-3xl p-10 text-center space-y-6 shadow-md">
            <div className="flex justify-center gap-3">
              <button
                onClick={() => {
                  setAtivo(false);
                  setModoPausa(false);
                  setSegundos(50 * 60);
                }}
                className={`px-6 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  !modoPausa
                    ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                Foco (50m)
              </button>
              <button
                onClick={() => {
                  setAtivo(false);
                  setModoPausa(true);
                  setSegundos(10 * 60);
                }}
                className={`px-6 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  modoPausa
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                Pausa (10m)
              </button>
            </div>
            <div
              className={`text-7xl font-black font-mono ${
                modoPausa ? 'text-amber-500' : 'text-rose-600'
              }`}
            >
              {formatarTempo(segundos)}
            </div>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setAtivo(!ativo)}
                className={`flex items-center gap-2 px-7 py-3 rounded-xl text-white font-bold text-sm shadow transition cursor-pointer ${
                  modoPausa
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500'
                    : 'bg-gradient-to-r from-rose-500 to-pink-600'
                }`}
              >
                {ativo ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}{' '}
                {ativo ? 'Pausar' : 'Iniciar'}
              </button>
              <button
                onClick={() => {
                  setAtivo(false);
                  setSegundos(modoPausa ? 10 * 60 : 50 * 60);
                }}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200 transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Zerar
              </button>
            </div>
          </div>
        )}
      </main>

      {mostrarGuiaIOS && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-slate-800 text-base flex items-center gap-2">
                <Download className="w-5 h-5 text-emerald-500" />
                Instalar Aprova Quiterianópolis
              </h3>
              <button
                onClick={() => setMostrarGuiaIOS(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Para adicionar o site como um aplicativo na tela inicial do seu celular:
            </p>
            <div className="space-y-3 text-xs text-slate-700">
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-100">
                <p className="font-bold text-blue-800 mb-1">No iPhone (Safari):</p>
                <p>Toque no ícone de <strong>Compartilhar</strong> (quadrado com seta para cima) e escolha <strong>"Adicionar à Tela de Início"</strong>.</p>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                <p className="font-bold text-emerald-800 mb-1">No Android (Chrome):</p>
                <p>Toque nos <strong>três pontinhos</strong> no canto superior direito e selecione <strong>"Instalar aplicativo"</strong> ou <strong>"Adicionar à tela inicial"</strong>.</p>
              </div>
            </div>
            <button
              onClick={() => setMostrarGuiaIOS(false)}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition cursor-pointer"
            >
              Entendi
            </button>
          </div>
        </div>
      )}

      {mostrarPix && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-slate-800 text-base flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                Apoiar o Aprova Quiterianópolis
              </h3>
              <button
                onClick={() => setMostrarPix(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Este projeto é gratuito para ajudar nos estudos da nossa região. Se ele está sendo útil para você, qualquer contribuição via Pix ajuda a manter tudo no ar!
            </p>

            
              {PIX_INFO.qrCode && (
           <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-50 border border-slate-200">
             <img
               src={PIX_INFO.qrCode}
               alt="QR Code Pix"
               className="w-44 h-44 object-contain rounded-xl bg-white p-1.5 border border-slate-200 shadow-sm"
               onError={(e) => {
                 e.currentTarget.parentElement.style.display = 'none';
               }}
             />
             <span className="text-[11px] font-semibold text-slate-500 mt-2">
               Aponte a câmera do app do seu banco
             </span>
           </div>
         )}
         <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 font-semibold">Tipo:</span>
                <span className="text-slate-800 font-bold">{PIX_INFO.tipo}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 font-semibold">Favorecido:</span>
                <span className="text-slate-800 font-bold text-right">{PIX_INFO.beneficiario}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 font-semibold">Banco:</span>
                <span className="text-slate-800 font-bold">{PIX_INFO.banco}</span>
              </div>
              <div className="pt-2 border-t border-slate-200">
                <span className="text-[11px] uppercase tracking-wider font-bold text-slate-500 block mb-1">
                  Chave Pix
                </span>
                <div className="flex items-center gap-2">
                  <code className="flex-1 bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-[11px] font-mono text-slate-800 break-all select-all">
                    {PIX_INFO.chave}
                  </code>
                  <button
                    onClick={handleCopiarPix}
                    className={`px-3 py-2 rounded-lg font-bold text-xs flex items-center gap-1 shrink-0 transition cursor-pointer ${
                      pixCopiado
                        ? 'bg-emerald-500 text-white'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    }`}
                  >
                    {pixCopiado ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {pixCopiado ? 'Copiado!' : 'Copiar'}
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => setMostrarPix(false)}
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition cursor-pointer"
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      {/* ================= ESPAÇO DE PROPAGANDA / PARCEIRO ================= */}
      <section className="w-full px-4 sm:px-6 lg:px-10 pb-6">
        <div className="max-w-5xl mx-auto bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-center sm:justify-center gap-6">
          <img
            src="/anuncio.png"
            alt="Logo Clínica Benevides"
            className="w-60 sm:w-72 h-24 sm:h-28 object-contain shrink-0"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />

          <a
            href="https://wa.me/5588981854595?text=Ol%C3%A1!%20Vi%20seu%20an%C3%BAncio%20no%20Aprova%20Quiterian%C3%B3polis."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow whitespace-nowrap transition hover:scale-105 shrink-0"
          >
            <span>Entrar em Contato</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>
      
      <footer className="w-full bg-gradient-to-r bg-[#173B75] text-white mt-auto">
        <div className="w-full px-4 sm:px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <span>
            <strong className="text-amber-300">Aprova Quiterianópolis</strong> • Edital nº 001/2026 - Retificado (Aditivo nº 01/2026)
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMostrarPix(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 hover:bg-rose-500 text-white font-bold text-[11px] transition cursor-pointer"
            >
              <Heart className="w-3 h-3 fill-current" />
              Apoiar com Pix
            </button>
            <span>
              Desenvolvido por <strong className="text-white">Pedro Jr</strong>
            </span>
          </div>
        </div>
      </footer>

      {/* ================= MODAL FLUTUANTE DE TUTORIAL (1º ACESSO) ================= */}
      {mostrarTutorial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-7 text-center relative border border-slate-200 transition-all duration-300 scale-100">
            {/* Botão discreto de fechar no canto superior */}
            <button
              onClick={fecharTutorial}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-sm font-bold px-2 py-1 rounded-lg hover:bg-slate-100 transition"
              aria-label="Fechar tutorial"
            >
              ✕
            </button>

            {/* Ícone do passo atual com leve animação de flutuar */}
            <div className="text-5xl mb-3 animate-bounce">
              {passosTutorial[passoTutorial].icone}
            </div>

            {/* Indicador de progresso (bolinhas) */}
            <div className="flex justify-center gap-1.5 mb-4">
              {passosTutorial.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === passoTutorial
                      ? 'w-6 bg-blue-600'
                      : 'w-2 bg-slate-200'
                  }`}
                />
              ))}
            </div>

            {/* Título e texto explicativo */}
            <h2 className="text-xl font-extrabold text-slate-800 mb-2">
              {passosTutorial[passoTutorial].titulo}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              {passosTutorial[passoTutorial].texto}
            </p>

            {/* Botões de navegação */}
            <div className="flex items-center justify-between gap-3">
              {passoTutorial > 0 ? (
                <button
                  onClick={() => setPassoTutorial((prev) => prev - 1)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 font-bold text-sm transition"
                >
                  ← Voltar
                </button>
              ) : (
                <button
                  onClick={fecharTutorial}
                  className="px-4 py-2.5 rounded-xl text-slate-400 hover:text-slate-600 font-semibold text-sm transition"
                >
                  Pular tutorial
                </button>
              )}

              {passoTutorial < passosTutorial.length - 1 ? (
                <button
                  onClick={() => setPassoTutorial((prev) => prev + 1)}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition hover:scale-105"
                >
                  Próximo →
                </button>
              ) : (
                <button
                  onClick={fecharTutorial}
                  className="px-6 py-2.5 rounded-xl bg-[#0D9970] hover:bg-[#0b8560] text-white font-bold text-sm shadow-md transition hover:scale-105"
                >
                  Começar a estudar! 🚀
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
