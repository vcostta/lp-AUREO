export type BillingCycle = 'monthly' | 'annual';

export interface PricingPlan {
  id: BillingCycle;
  name: string;
  priceFormatted: string;
  priceValue: number;
  periodLabel: string;
  referencePriceFormatted?: string;
  savingsBadge?: string;
  billingNote: string;
  description: string;
  ctaLabel: string;
  isHighlighted: boolean;
  comparisonNote?: string;
}

const MONTHLY_PRICE = 99.9;
const ANNUAL_PRICE = 897.0;
const TWELVE_MONTHS_TOTAL = Number((MONTHLY_PRICE * 12).toFixed(2)); // 1198.80
const ANNUAL_NOMINAL_SAVINGS = Number((TWELVE_MONTHS_TOTAL - ANNUAL_PRICE).toFixed(2)); // 301.80
const ANNUAL_SAVINGS_PERCENT = Math.round((ANNUAL_NOMINAL_SAVINGS / TWELVE_MONTHS_TOTAL) * 100); // 25

export const PRICING_MATH = {
  monthlyPrice: MONTHLY_PRICE,
  annualPrice: ANNUAL_PRICE,
  twelveMonthsTotal: TWELVE_MONTHS_TOTAL,
  annualNominalSavings: ANNUAL_NOMINAL_SAVINGS,
  annualSavingsPercent: ANNUAL_SAVINGS_PERCENT,
} as const;

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'annual',
    name: 'Anual',
    priceFormatted: 'R$ 897,00',
    priceValue: ANNUAL_PRICE,
    periodLabel: 'Pagamento anual',
    referencePriceFormatted: 'De R$ 1.198,80',
    savingsBadge: 'MAIOR ECONOMIA',
    billingNote: 'Você economiza R$ 301,80 no ano.',
    description:
      'A opção mais econômica para manter sua operação organizada o ano inteiro.',
    ctaLabel: 'Assinar plano anual',
    isHighlighted: true,
    comparisonNote: 'Aproximadamente 25% de economia em relação a 12 mensalidades.',
  },
  {
    id: 'monthly',
    name: 'Mensal',
    priceFormatted: 'R$ 99,90',
    priceValue: MONTHLY_PRICE,
    periodLabel: 'por mês',
    billingNote: 'Cobrança mensal, sem compromisso de ciclo anual.',
    description:
      'Alternativa flexível para começar mês a mês e estruturar sua gestão.',
    ctaLabel: 'Assinar mensalmente',
    isHighlighted: false,
  },
];

export const INCLUDED_PLATFORM_CAPABILITIES = [
  'Clientes, ficha individual e histórico',
  'Contratos, parcelas e baixas de pagamento',
  'Painel de vencimentos e atrasos',
  'Simulador (Juros Simples, SAC, Price e taxa reversa)',
  'Rotas com abertura em Google Maps e Waze',
  'Mensagens prontas para WhatsApp assistido',
  'Importação e exportação CSV',
  'Relatórios, caixa e modo de privacidade',
  'Acesso web ou instalação como PWA',
] as const;
