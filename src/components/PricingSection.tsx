import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  INCLUDED_PLATFORM_CAPABILITIES,
  PRICING_PLANS,
  type BillingCycle,
} from '../config/pricing';
import { Reveal } from './Reveal';

interface PricingSectionProps {
  onSignupClick: (context: 'general' | 'monthly' | 'annual') => void;
}

export function PricingSection({ onSignupClick }: PricingSectionProps) {
  const [selectedCycle, setSelectedCycle] = useState<BillingCycle>('annual');

  return (
    <section
      id="planos"
      className="relative bg-[#0D0E10] py-20 sm:py-28 lg:py-32"
    >
      <div className="aureo-divider absolute inset-x-0 top-0" />

      <div className="mx-auto max-w-[1140px] px-5 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-[700px] text-center">
          <p className="text-[13px] font-medium text-[#D3B675]">Planos e assinatura</p>
          <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F4F3EF] sm:text-[42px] lg:text-[48px]">
            Escolha como deseja organizar sua operação.
          </h2>
          <p className="mx-auto mt-3.5 max-w-[52ch] text-[15px] leading-[1.6] text-[#A6A9AE] sm:text-[16px]">
            Mesma plataforma completa nos dois ciclos. No anual, você garante uma economia de{' '}
            <span className="font-mono font-medium text-[#D3B675] tabular-nums">R$ 301,80</span>.
          </p>

          {/* Toggle opcional para dar foco rápido — vantagem anual permanece sempre visível nos cards */}
          <div
            role="group"
            aria-label="Destacar ciclo de assinatura"
            className="mt-8 inline-flex items-center gap-1 rounded-full border border-[#F4F3EF]/10 bg-[#111315] p-1"
          >
            <button
              type="button"
              onClick={() => setSelectedCycle('annual')}
              aria-pressed={selectedCycle === 'annual'}
              className={`inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-full px-5 text-[13px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89552] ${
                selectedCycle === 'annual'
                  ? 'bg-[#B89552] text-[#090A0B]'
                  : 'text-[#A6A9AE] hover:text-[#F4F3EF]'
              }`}
            >
              <span>Anual</span>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  selectedCycle === 'annual' ? 'text-[#090A0B]/80' : 'text-[#D3B675]'
                }`}
              >
                -25%
              </span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedCycle('monthly')}
              aria-pressed={selectedCycle === 'monthly'}
              className={`h-9 whitespace-nowrap rounded-full px-5 text-[13px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89552] ${
                selectedCycle === 'monthly'
                  ? 'bg-[#20242A] text-[#F4F3EF]'
                  : 'text-[#A6A9AE] hover:text-[#F4F3EF]'
              }`}
            >
              Mensal
            </button>
          </div>
        </Reveal>

        {/* Cards lado a lado: Anual sempre em destaque visual principal */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-12 lg:gap-8">
          {PRICING_PLANS.map((plan, idx) => {
            const isAnnual = plan.id === 'annual';
            const isSelected = selectedCycle === plan.id;

            return (
              <Reveal
                key={plan.id}
                delayMs={idx * 70}
                className={`h-full ${isAnnual ? 'md:col-span-7' : 'md:col-span-5'}`}
              >
                <article
                  onClick={() => setSelectedCycle(plan.id)}
                  className={`relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border p-7 transition-all duration-300 sm:p-9 ${
                    isAnnual
                      ? isSelected
                        ? 'border-[#B89552]/55 bg-[#15181C] shadow-[0_28px_72px_-28px_rgba(184,149,82,0.28)]'
                        : 'border-[#B89552]/32 bg-[#14171B]'
                      : isSelected
                        ? 'border-[#F4F3EF]/25 bg-[#14171B]'
                        : 'border-[#F4F3EF]/8 bg-[#111315] hover:border-[#F4F3EF]/16'
                  }`}
                >
                  {isAnnual && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(ellipse_70%_100%_at_50%_0%,rgba(184,149,82,0.14),transparent_72%)]"
                    />
                  )}

                  <div className="relative flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#F4F3EF]">
                      Plano {plan.name}
                    </h3>
                    {plan.savingsBadge && (
                      <span className="rounded-md bg-[#B89552]/18 px-2.5 py-1 text-[11px] font-semibold tracking-[0.04em] text-[#D3B675]">
                        {plan.savingsBadge}
                      </span>
                    )}
                  </div>

                  <p className="relative mt-2.5 max-w-[44ch] text-[14px] leading-relaxed text-[#A6A9AE]">
                    {plan.description}
                  </p>

                  {/* Bloco de preço com referência riscada no plano anual */}
                  <div className="relative mt-7 border-b border-[#F4F3EF]/8 pb-7">
                    {plan.referencePriceFormatted ? (
                      <p className="mb-1 font-mono text-sm text-[#747980] line-through tabular-nums">
                        {plan.referencePriceFormatted}
                      </p>
                    ) : (
                      <p className="mb-1 text-xs text-[#747980]">
                        Equivalente a R$ 1.198,80 em 12 meses
                      </p>
                    )}

                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span
                        className={`font-mono font-semibold leading-none tracking-[-0.04em] tabular-nums ${
                          isAnnual
                            ? 'text-[44px] text-[#D3B675] sm:text-[54px]'
                            : 'text-[38px] text-[#F4F3EF] sm:text-[42px]'
                        }`}
                      >
                        {plan.priceFormatted}
                      </span>
                      <span className="text-sm text-[#A6A9AE]">{plan.periodLabel}</span>
                    </div>
                  </div>

                  {/* Economia destacada diretamente no card anual */}
                  <div className="relative mt-5 flex-1 space-y-1.5 text-[14px] leading-relaxed">
                    <p className={isAnnual ? 'font-semibold text-[#F4F3EF]' : 'text-[#F4F3EF]/85'}>
                      {plan.billingNote}
                    </p>
                    {plan.comparisonNote && (
                      <p className="text-[13.5px] text-[#D3B675]">{plan.comparisonNote}</p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSignupClick(plan.id);
                    }}
                    className={`relative mt-8 inline-flex min-h-[50px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[14px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D3B675] ${
                      isAnnual
                        ? 'bg-[#B89552] text-[#090A0B] hover:bg-[#D3B675]'
                        : 'border border-[#F4F3EF]/14 bg-[#191C20] text-[#F4F3EF] hover:border-[#F4F3EF]/28 hover:bg-[#20242A]'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Recursos incluídos em ambos os planos */}
        <Reveal delayMs={110} className="mt-8">
          <div className="rounded-2xl border border-[#F4F3EF]/8 bg-[#111315] p-6 sm:p-8">
            <h3 className="text-[14.5px] font-semibold text-[#F4F3EF]">
              Incluído nos dois planos
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {INCLUDED_PLATFORM_CAPABILITIES.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[#A6A9AE]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B89552]"
                    strokeWidth={2}
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <div className="aureo-divider absolute inset-x-0 bottom-0" />
    </section>
  );
}
