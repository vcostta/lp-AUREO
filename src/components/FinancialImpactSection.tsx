import { ArrowRight, CalendarClock, FileWarning, ReceiptText } from 'lucide-react';
import { Reveal } from './Reveal';

interface FinancialImpactSectionProps {
  onSignupClick: (context: 'general' | 'monthly' | 'annual') => void;
}

const SCENARIO_ITEMS = [
  {
    icon: CalendarClock,
    title: 'Parcelas vencidas sem acompanhamento adequado',
    detail: '4 parcelas de R$ 350',
    amount: 'R$ 1.400',
    percent: 47,
    barColor: 'bg-[#D56A6A]',
    accentClass: 'text-[#D56A6A]',
    iconBgClass: 'border-[#D56A6A]/25 bg-[#D56A6A]/10 text-[#D56A6A]',
  },
  {
    icon: ReceiptText,
    title: 'Recebimentos sem conferência ou baixa organizada',
    detail: '3 recebimentos de R$ 250',
    amount: 'R$ 750',
    percent: 25,
    barColor: 'bg-[#D6AF65]',
    accentClass: 'text-[#D6AF65]',
    iconBgClass: 'border-[#D6AF65]/25 bg-[#D6AF65]/10 text-[#D6AF65]',
  },
  {
    icon: FileWarning,
    title: 'Contratos com informações desatualizadas',
    detail: '2 valores de R$ 400 que precisam de conferência',
    amount: 'R$ 800',
    percent: 28,
    barColor: 'bg-[#B89552]',
    accentClass: 'text-[#D3B675]',
    iconBgClass: 'border-[#B89552]/25 bg-[#B89552]/12 text-[#D3B675]',
  },
] as const;

export function FinancialImpactSection({ onSignupClick }: FinancialImpactSectionProps) {
  return (
    <section
      id="impacto-financeiro"
      className="relative bg-[#0D0E10] py-20 sm:py-28 lg:py-32"
    >
      <div className="aureo-divider absolute inset-x-0 top-0" />

      <div className="mx-auto max-w-[1160px] px-5 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-[760px] text-center">
          <p className="text-[13px] font-medium text-[#D3B675]">Simulação visual</p>
          <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F4F3EF] sm:text-[42px] lg:text-[48px]">
            Quanto dinheiro pode estar passando despercebido na sua operação?
          </h2>
          <p className="mx-auto mt-4 max-w-[58ch] text-[15px] leading-[1.6] text-[#A6A9AE] sm:text-[17px]">
            Pequenas falhas de acompanhamento podem comprometer a visibilidade sobre valores que
            sua operação ainda precisa receber.
          </p>
        </Reveal>

        {/* Painel financeiro visual estático (não é calculadora) */}
        <Reveal delayMs={80} className="mt-12">
          <div className="overflow-hidden rounded-3xl border border-[#F4F3EF]/10 bg-[#111315] shadow-[0_32px_80px_-32px_rgba(0,0,0,0.85)]">
            {/* Topo do painel com indicador principal */}
            <div className="relative border-b border-[#F4F3EF]/8 bg-[radial-gradient(ellipse_65%_120%_at_50%_0%,rgba(184,149,82,0.12),transparent_72%)] px-6 py-10 text-center sm:px-10 sm:py-12">
              <p className="text-xs font-medium tracking-[0.02em] text-[#A6A9AE]">
                Total do cenário ilustrativo
              </p>
              <p className="mt-2 font-mono text-[46px] font-semibold leading-none tracking-[-0.04em] text-[#D3B675] tabular-nums sm:text-[64px] lg:text-[72px]">
                R$ 2.950
              </p>
              <p className="mt-3 text-[15px] font-medium text-[#F4F3EF] sm:text-[17px]">
                em valores que podem ficar fora do radar.
              </p>

              {/* Barra proporcional composta pelas 3 frentes */}
              <div
                aria-hidden="true"
                className="mx-auto mt-7 flex h-2 max-w-[520px] gap-1 overflow-hidden rounded-full bg-[#20242A]"
              >
                <div className="h-full bg-[#D56A6A]" style={{ width: '47.5%' }} />
                <div className="h-full bg-[#D6AF65]" style={{ width: '25.4%' }} />
                <div className="h-full bg-[#B89552]" style={{ width: '27.1%' }} />
              </div>
            </div>

            {/* Três cartões de composição sem dupla contagem */}
            <div className="grid grid-cols-1 divide-y divide-[#F4F3EF]/8 md:grid-cols-3 md:divide-x md:divide-y-0">
              {SCENARIO_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="flex flex-col p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border ${item.iconBgClass}`}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      <span className="font-mono text-xs text-[#747980] tabular-nums">
                        {item.percent}% do exemplo
                      </span>
                    </div>

                    <p className={`mt-5 font-mono text-[30px] font-semibold tracking-[-0.03em] tabular-nums ${item.accentClass}`}>
                      {item.amount}
                    </p>

                    <h3 className="mt-2 text-[15px] font-semibold leading-snug text-[#F4F3EF]">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-[13px] text-[#A6A9AE]">{item.detail}</p>

                    <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-[#20242A]">
                      <div
                        className={`h-full rounded-full ${item.barColor}`}
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Rodapé do painel: aviso ilustrativo obrigatório + transição */}
            <div className="flex flex-col items-center justify-between gap-6 border-t border-[#F4F3EF]/8 bg-[#0B0C0E] px-6 py-7 text-center sm:px-10 lg:flex-row lg:text-left">
              <div>
                <p className="text-[16px] font-medium text-[#F4F3EF] sm:text-[17px]">
                  Com a Áureo, você centraliza seus controles e acompanha sua operação com mais
                  clareza.
                </p>
                <p className="mt-1.5 text-[12px] text-[#747980]">
                  Exemplo ilustrativo. Os valores variam conforme o tamanho e a organização de
                  cada operação.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSignupClick('general')}
                className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#B89552] px-7 text-[14px] font-semibold text-[#090A0B] transition-all duration-200 hover:bg-[#D3B675] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D3B675] sm:w-auto"
              >
                <span>Quero organizar minha operação</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="aureo-divider absolute inset-x-0 bottom-0" />
    </section>
  );
}
