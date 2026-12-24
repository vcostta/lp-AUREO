/**
 * Configuração central da landing page Áureo Capital.
 *
 * IMPORTANTE (INTEGRAÇÃO):
 * Defina APP_SIGNUP_URL assim que a rota pública oficial de cadastro/assinatura
 * da plataforma (hospedada em https://aureo-guardian-panel.lovable.app) for confirmada.
 * Não invente rotas. Enquanto estiver vazia, os botões comerciais exibirão um aviso
 * transparente informando a pendência de configuração.
 */
export const SITE_CONFIG = {
  brandName: 'Áureo Capital',
  platformReferenceUrl: 'https://aureo-guardian-panel.lovable.app',
  APP_SIGNUP_URL: '' as string,
  OFFICIAL_LOGO_PATH: '/assets/aureo-bear-sm.png' as string,
  OFFICIAL_BEAR_HERO_PATH: '/assets/aureo-bear.png' as string,
  LEGAL_URLS: {
    privacyPolicy: '' as string,
    termsOfUse: '' as string,
  },
  navLinks: [
    { label: 'Início', href: '#inicio' },
    { label: 'Plataforma', href: '#plataforma' },
    { label: 'Recursos', href: '#recursos' },
    { label: 'Planos', href: '#planos' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Dúvidas', href: '#duvidas' },
  ],
} as const;

export interface ScreenshotAsset {
  id: string;
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
  orientation: 'desktop' | 'mobile';
}

export const SCREENSHOTS = {
  dashboardDesktop: {
    id: 'dashboard-desktop',
    src: '/assets/aistudio/Gemini_Generated_Image_da1c46b17de3ab70_e7e45d78.jpeg',
    alt: 'Painel principal da plataforma Áureo Capital com resumo de capital inicial, total a receber e caixa',
    label: 'Dashboard',
    width: 1364,
    height: 704,
    orientation: 'desktop',
  },
  contractsDesktop: {
    id: 'contracts-desktop',
    src: '/assets/aistudio/Gemini_Generated_Image_997f4bd0fb83a0dc_4f217de9.jpeg',
    alt: 'Tela de contratos da Áureo Capital exibindo filtros de status, progresso de parcelas e próximos vencimentos',
    label: 'Contratos',
    width: 1369,
    height: 704,
    orientation: 'desktop',
  },
  simulatorDesktop: {
    id: 'simulator-desktop',
    src: '/assets/aistudio/Gemini_Generated_Image_5b332e27d2ff74f6_0c06dac9.jpeg',
    alt: 'Simulador de crédito da Áureo Capital com cálculo de parcelas, juros, composição e retorno',
    label: 'Simulador',
    width: 1364,
    height: 704,
    orientation: 'desktop',
  },
  clientsDesktop: {
    id: 'clients-desktop',
    src: '/assets/aistudio/Gemini_Generated_Image_f074143c32e9a3ec_f522710a.jpeg',
    alt: 'Carteira de clientes da Áureo Capital com busca, filtros por atraso e ações de importação e exportação',
    label: 'Clientes',
    width: 1408,
    height: 728,
    orientation: 'desktop',
  },
  clientDetailDesktop: {
    id: 'client-detail-desktop',
    src: '/assets/aistudio/Gemini_Generated_Image_e1075bd3aac9aacb_937feba2.jpeg',
    alt: 'Ficha individual do cliente na Áureo Capital com resumo financeiro, créditos ativos, quitados e movimentação',
    label: 'Ficha do cliente',
    width: 1379,
    height: 704,
    orientation: 'desktop',
  },
  reportsDesktop: {
    id: 'reports-desktop',
    src: '/assets/aistudio/Gemini_Generated_Image_3805e4c2d9abbb20_18218c38.jpeg',
    alt: 'Relatórios da Áureo Capital com comparativo de emprestado versus recebido, status dos créditos e exportação CSV',
    label: 'Relatórios',
    width: 1371,
    height: 704,
    orientation: 'desktop',
  },
  dashboardMobile: {
    id: 'dashboard-mobile',
    src: '/assets/aistudio/Gemini_Generated_Image_99ef334d85c939f7_5c615e28.jpeg',
    alt: 'Painel mobile da Áureo Capital com resumo da operação',
    label: 'Dashboard mobile',
    width: 672,
    height: 1454,
    orientation: 'mobile',
  },
  contractsMobile: {
    id: 'contracts-mobile',
    src: '/assets/aistudio/Gemini_Generated_Image_c24f5cac76b9135c_d289644a.jpeg',
    alt: 'Contratos mobile da Áureo Capital com progresso de pagamento e status',
    label: 'Contratos mobile',
    width: 672,
    height: 1454,
    orientation: 'mobile',
  },
  routesMobile: {
    id: 'routes-mobile',
    src: '/assets/aistudio/Gemini_Generated_Image_c532f259e4d8d7f0_9c541954.jpeg',
    alt: 'Rotas mobile da Áureo Capital com paradas pendentes, WhatsApp e encaminhamento para GPS externo',
    label: 'Rotas mobile',
    width: 672,
    height: 1454,
    orientation: 'mobile',
  },
} satisfies Record<string, ScreenshotAsset>;
