import { SCREENSHOTS, type ScreenshotAsset } from '../config/site';

export interface SolutionPillar {
  index: string;
  label: string;
  title: string;
  description: string;
  highlights: string[];
  desktopImage: ScreenshotAsset;
  mobileImage?: ScreenshotAsset;
  layout: 'image-right' | 'image-left';
  note?: string;
}

export const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    index: '01',
    label: 'Carteira e cadastro',
    title: 'Gestão de clientes e contratos',
    description:
      'Organize informações de clientes, contratos, parcelas e histórico em um único ambiente. A ficha individual reúne resumo financeiro, dados cadastrais, créditos vinculados e notas.',
    highlights: [
      'Busca rápida por nome, CPF ou telefone',
      'Ficha individual com créditos ativos, quitados e histórico',
      'Filtros por status de adimplência e vencimento',
    ],
    desktopImage: SCREENSHOTS.clientDetailDesktop,
    layout: 'image-right',
  },
  {
    index: '02',
    label: 'Acompanhamento',
    title: 'Recebimentos e inadimplência',
    description:
      'Acompanhe vencimentos, parcelas pagas, pendências e valores a receber com visão filtrável por período e status de cada contrato.',
    highlights: [
      'Indicadores de recebido no período e a receber',
      'Progresso visual de parcelas pagas em cada contrato',
      'Sinalização clara de contratos ativos, atrasados e quitados',
    ],
    desktopImage: SCREENSHOTS.contractsDesktop,
    mobileImage: SCREENSHOTS.contractsMobile,
    layout: 'image-left',
  },
  {
    index: '03',
    label: 'Operação externa',
    title: 'Rotas e visitas',
    description:
      'Organize visitas utilizando vencimentos e endereços cadastrados, ordenando paradas pendentes e abrindo os trajetos diretamente em aplicativos externos de navegação.',
    highlights: [
      'Lista de paradas pendentes e registro de visitados',
      'Encaminhamento direto para Google Maps e Waze',
      'Atalho assistido para abrir conversa no WhatsApp',
    ],
    desktopImage: SCREENSHOTS.clientsDesktop,
    mobileImage: SCREENSHOTS.routesMobile,
    layout: 'image-right',
    note: 'O traçado e a navegação utilizam aplicativos externos (Google Maps e Waze), não mapa interno com GPS próprio.',
  },
  {
    index: '04',
    label: 'Precificação e cálculo',
    title: 'Simulador financeiro',
    description:
      'Simule operações antes de formalizar contratos com juros simples, tabela SAC e Price, além de cálculo reverso para encontrar a taxa a partir do valor desejado de recebimento.',
    highlights: [
      'Modelos de cálculo: Juros Simples, SAC e Price',
      'Cálculo reverso de taxa e composição capital vs. juros',
      'Conversão da simulação em rascunho de contrato',
    ],
    desktopImage: SCREENSHOTS.simulatorDesktop,
    layout: 'image-left',
  },
  {
    index: '05',
    label: 'Análise financeira',
    title: 'Caixa e relatórios',
    description:
      'Tenha uma visão organizada de movimentações, saldo em caixa, volume emprestado versus recebido e desempenho geral da carteira ao longo dos períodos.',
    highlights: [
      'Comparativo de valores emprestados e recebidos por mês',
      'Acompanhamento de ticket médio, prazo médio e status da carteira',
      'Exportação dos dados em formato CSV',
    ],
    desktopImage: SCREENSHOTS.reportsDesktop,
    layout: 'image-right',
    note: 'O painel principal também exibe o saldo manual de caixa para edição rápida. A captura dedicada da tela de Caixa não está incluída neste conjunto visual.',
  },
];

export interface ShowcaseModule {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  points: string[];
  desktopImage: ScreenshotAsset;
  mobileImage: ScreenshotAsset;
}

export const SHOWCASE_MODULES: ShowcaseModule[] = [
  {
    id: 'dashboard',
    index: '01',
    label: 'Dashboard',
    title: 'Resumo claro da operação em uma única tela',
    description:
      'Visualize capital inicial, total a receber, saldo em caixa e movimentações do período selecionado com alternância rápida entre hoje, semana, mês ou intervalo personalizado.',
    points: ['Capital inicial e total a receber', 'Filtros por período', 'Modo de privacidade de valores'],
    desktopImage: SCREENSHOTS.dashboardDesktop,
    mobileImage: SCREENSHOTS.dashboardMobile,
  },
  {
    id: 'contratos',
    index: '02',
    label: 'Contratos',
    title: 'Controle objetivo de parcelas e vencimentos',
    description:
      'Filtre contratos ativos, atrasados, quitados ou cancelados, acompanhe a barra de progresso de pagamentos e consulte rapidamente o próximo vencimento de cada operação.',
    points: ['Filtros por status', 'Progresso por parcelas pagas', 'Acesso direto aos detalhes'],
    desktopImage: SCREENSHOTS.contractsDesktop,
    mobileImage: SCREENSHOTS.contractsMobile,
  },
  {
    id: 'simulador',
    index: '03',
    label: 'Simulador',
    title: 'Simulações em tempo real antes de fechar negócio',
    description:
      'Compare parcelas, juros totais, retorno e composição entre capital e juros nos modelos Juros Simples, SAC e Price, com opção de encaminhar os dados para um novo contrato.',
    points: ['Juros Simples, SAC e Price', 'Cálculo reverso de taxa', 'Cronograma detalhado de parcelas'],
    desktopImage: SCREENSHOTS.simulatorDesktop,
    mobileImage: SCREENSHOTS.dashboardMobile,
  },
  {
    id: 'clientes',
    index: '04',
    label: 'Clientes',
    title: 'Carteira pesquisável com histórico completo',
    description:
      'Localize clientes por nome, CPF ou telefone, filtre quem está em atraso ou com pagamento previsto para hoje e acesse a ficha completa com contratos, notas e movimentações.',
    points: ['Busca instantânea', 'Filtros operacionais', 'Importação e exportação CSV'],
    desktopImage: SCREENSHOTS.clientsDesktop,
    mobileImage: SCREENSHOTS.contractsMobile,
  },
  {
    id: 'rotas',
    index: '05',
    label: 'Rotas',
    title: 'Visitas organizadas no celular para o dia a dia',
    description:
      'Reúna endereços pendentes de visita, reordene paradas, registre visitas realizadas e abra o trajeto no Google Maps ou Waze, com atalho assistido para contato no WhatsApp.',
    points: ['Ordem manual de paradas', 'Abertura em Maps e Waze', 'Marcação de visitas concluídas'],
    desktopImage: SCREENSHOTS.clientDetailDesktop,
    mobileImage: SCREENSHOTS.routesMobile,
  },
  {
    id: 'caixa-relatorios',
    index: '06',
    label: 'Caixa e Relatórios',
    title: 'Leitura periódica de desempenho e fluxo',
    description:
      'Acompanhe o saldo em caixa pelo painel e utilize os relatórios visuais para comparar volume emprestado e recebido, distribuição de status, ticket médio e prazo médio.',
    points: ['Emprestado vs. recebido', 'Status dos créditos', 'Exportação em CSV'],
    desktopImage: SCREENSHOTS.reportsDesktop,
    mobileImage: SCREENSHOTS.dashboardMobile,
  },
];

export interface ComplementaryTool {
  title: string;
  description: string;
  kind: 'Recurso interno' | 'Ação assistida' | 'Link externo' | 'Acesso web / PWA';
  iconName:
    | 'calendar'
    | 'checkCircle'
    | 'history'
    | 'fileText'
    | 'fileSpreadsheet'
    | 'eyeOff'
    | 'messageSquare'
    | 'navigation'
    | 'smartphone';
}

export const COMPLEMENTARY_TOOLS: ComplementaryTool[] = [
  {
    title: 'Agenda de vencimentos e eventos',
    description:
      'Consulte vencimentos previstos e compromissos da operação organizados por data em calendário dedicado.',
    kind: 'Recurso interno',
    iconName: 'calendar',
  },
  {
    title: 'Baixa de pagamentos',
    description:
      'Registre o recebimento de parcelas manualmente dentro de cada contrato, mantendo o saldo atualizado.',
    kind: 'Recurso interno',
    iconName: 'checkCircle',
  },
  {
    title: 'Histórico de contratos',
    description:
      'Mantenha o registro de créditos ativos, quitados e cancelados vinculado diretamente à ficha de cada cliente.',
    kind: 'Recurso interno',
    iconName: 'history',
  },
  {
    title: 'Notas e informações de clientes',
    description:
      'Centralize observações relevantes, dados cadastrais e anotações de acompanhamento no mesmo perfil.',
    kind: 'Recurso interno',
    iconName: 'fileText',
  },
  {
    title: 'Importação e exportação CSV',
    description:
      'Exporte relatórios e listas em arquivo CSV e utilize a importação estruturada para dados compatíveis.',
    kind: 'Recurso interno',
    iconName: 'fileSpreadsheet',
  },
  {
    title: 'Privacidade de valores',
    description:
      'Oculte cifras monetárias na interface com um clique quando precisar acessar a plataforma em público.',
    kind: 'Recurso interno',
    iconName: 'eyeOff',
  },
  {
    title: 'Mensagens preparadas para WhatsApp',
    description:
      'Gere textos e comprovantes prontos para abrir no WhatsApp. O envio é sempre confirmado manualmente por você — não há disparo automático ou API oficial.',
    kind: 'Ação assistida',
    iconName: 'messageSquare',
  },
  {
    title: 'Encaminhamento para aplicativos de rota',
    description:
      'Abra endereços de clientes diretamente no Google Maps ou Waze. A navegação acontece no aplicativo externo escolhido.',
    kind: 'Link externo',
    iconName: 'navigation',
  },
  {
    title: 'Uso no computador ou PWA instalável',
    description:
      'Acesse pelo navegador no desktop ou instale como atalho web (PWA) na tela inicial do celular. Não se trata de aplicativo nativo de loja.',
    kind: 'Acesso web / PWA',
    iconName: 'smartphone',
  },
];

export interface PrivacyItem {
  title: string;
  description: string;
  iconName: 'layers' | 'clipboardList' | 'eyeOff' | 'building' | 'lock';
}

export const PRIVACY_ITEMS: PrivacyItem[] = [
  {
    title: 'Organização de dados e registros',
    description:
      'Clientes, contratos, parcelas e notas ficam estruturados em cadastros próprios, reduzindo a dispersão entre arquivos soltos.',
    iconName: 'layers',
  },
  {
    title: 'Histórico de alterações por auditoria',
    description:
      'A plataforma conta com seção de auditoria para apoiar a consulta de alterações registradas na operação.',
    iconName: 'clipboardList',
  },
  {
    title: 'Modo de privacidade de valores',
    description:
      'Ative a ocultação rápida de valores numéricos na tela para maior discrição ao consultar a carteira fora do escritório.',
    iconName: 'eyeOff',
  },
  {
    title: 'Organização por empresa',
    description:
      'As informações ficam organizadas no contexto da conta/operação autenticada, evitando mistura com outros registros.',
    iconName: 'building',
  },
  {
    title: 'Acesso por autenticação',
    description:
      'O acesso ao painel exige login e senha vinculados à conta cadastrada na plataforma.',
    iconName: 'lock',
  },
];

export const MIGRATION_STEPS = [
  {
    index: '01',
    title: 'Arquivos fornecidos pelo cliente',
    description:
      'Envio das planilhas ou controles atuais que você deseja avaliar para organização.',
  },
  {
    index: '02',
    title: 'Análise de compatibilidade',
    description:
      'Verificação da estrutura dos campos, formatos de datas, valores e consistência básica dos registros.',
  },
  {
    index: '03',
    title: 'Autorização formal',
    description:
      'Confirmação expressa do responsável pela operação antes de qualquer tratamento ou carga de dados.',
  },
  {
    index: '04',
    title: 'Organização e mapeamento',
    description:
      'Adequação das colunas aos campos de clientes, contratos e parcelas suportados pela plataforma.',
  },
  {
    index: '05',
    title: 'Validação antes da importação',
    description:
      'Conferência prévia com o cliente antes da importação efetiva no ambiente.',
  },
] as const;

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'publico',
    question: 'Para quem a plataforma foi desenvolvida?',
    answer:
      'A Áureo Capital foi desenvolvida para operadores autônomos de crédito, pequenas financeiras, gestores de carteiras, profissionais que trabalham com empréstimos, pequenas equipes de cobrança e empresários que precisam organizar suas operações financeiras em um único ambiente.',
  },
  {
    id: 'celular',
    question: 'Posso utilizar no celular?',
    answer:
      'Sim. A plataforma é acessada pelo navegador e pode ser instalada como PWA (atalho web progressivo) na tela inicial do celular, com layout adaptado para consulta de painel, contratos e rotas. Não se trata de aplicativo nativo publicado em lojas.',
  },
  {
    id: 'contratos',
    question: 'Consigo acompanhar contratos e parcelas?',
    answer:
      'Sim. Você pode cadastrar clientes, vincular contratos, acompanhar o progresso de parcelas pagas, filtrar operações ativas, atrasadas, quitadas ou canceladas, realizar baixas de pagamentos e consultar o histórico individual de cada cliente.',
  },
  {
    id: 'simulador',
    question: 'A plataforma possui simulador financeiro?',
    answer:
      'Sim. O simulador permite calcular cenários usando Juros Simples, sistema SAC e tabela Price, além do cálculo reverso de taxa a partir do valor total que se deseja receber. Também é possível utilizar os parâmetros simulados para iniciar um contrato.',
  },
  {
    id: 'whatsapp',
    question: 'Como funciona a organização de cobranças pelo WhatsApp?',
    answer:
      'A plataforma prepara textos e comprovantes e oferece atalhos que abrem a conversa diretamente no WhatsApp. Não existe disparo automático em massa nem integração via WhatsApp API: você revisa e confirma o envio manualmente.',
  },
  {
    id: 'rotas',
    question: 'Posso organizar minhas visitas e rotas?',
    answer:
      'Sim. Você pode montar uma lista de paradas usando vencimentos e endereços cadastrados, reordenar a sequência manualmente, marcar paradas como visitadas e abrir os endereços no Google Maps ou Waze. A navegação por GPS ocorre diretamente nesses aplicativos externos.',
  },
  {
    id: 'importacao',
    question: 'É possível importar meus dados?',
    answer:
      'A plataforma oferece importação e exportação em formato CSV para dados compatíveis. Caso você tenha informações em planilhas ou outros controles, é possível avaliar uma importação assistida mediante análise de compatibilidade, autorização, mapeamento e validação prévia.',
  },
  {
    id: 'planos',
    question: 'Quais são os planos disponíveis?',
    answer:
      'Existem duas opções de assinatura para a plataforma: Plano Mensal por R$ 99,90 por mês ou Plano Anual por R$ 897,00 por ano. Comparado a 12 mensalidades (R$ 1.198,80), o plano anual representa uma economia nominal de R$ 301,80.',
  },
];
