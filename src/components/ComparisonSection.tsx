import { ArrowRight, Check, Minus } from 'lucide-react';
import { Reveal } from './Reveal';

const DISPERSED_ITEMS = [
  'Planilhas e anotações separadas',
  'Informações distribuídas',
  'Conferência manual',
  'Dificuldade para visualizar atrasos',
  'Controle financeiro fragmentado',
  'Dependência da memória e de processos manuais',
] as const;

const AUREO_ITEMS = [
  'Clientes e contratos organizados',
  'Parcelas e vencimentos em um só painel',
  'Acompanhamento de recebimentos',
  'Identificação de atrasos',
  'Visão de caixa e relatórios',
  'Ações de cobrança facilitadas pelo WhatsApp',
] as const;

export function ComparisonSection() {
  return (
    <section id="comparacao" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-[700px] text-center">
          <p className="text-[13px] font-medium text-[#D3B675]">Comparativo operacional</p>
          <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F4F3EF] sm:text-[42px]">
            Controles dispersos vs. gestão centralizada.
          </h2>
          <p className="mx-auto mt-3 max-w-[52ch] text-[15px] leading-[1.6] text-[#A6A9AE]">
            Veja a diferença prática entre administrar ferramentas separadas e reunir a rotina
            na Áureo Capital.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {/* Coluna: Controles dispersos */}
          <Reveal className="h-full">
            <article className="flex h-full flex-col rounded-3xl border border-[#F4F3EF]/8 bg-[#111315] p-7 sm:p-8">
              <p className="text-xs font-medium text-[#747980]">Cenário fragmentado</p>
              <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-[#A6A9AE]">
                Operação com controles dispersos
              </h3>

              <ul className="mt-7 divide-y divide-[#F4F3EF]/6 border-t border-[#F4F3EF]/6">
                {DISPERSED_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 py-3.5 text-[14.5px] text-[#A6A9AE]"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#191C20] text-[#747980]">
                      <Minus className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* Coluna: Operação centralizada na Áureo (destaque dourado) */}
          <Reveal delayMs={80} className="h-full">
            <article className="flex h-full flex-col rounded-3xl border border-[#B89552]/40 bg-[#14171B] p-7 shadow-[0_24px_64px_-28px_rgba(184,149,82,0.2)] sm:p-8">
              <p className="text-xs font-medium text-[#D3B675]">Ambiente unificado</p>
              <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-[#F4F3EF]">
                Operação centralizada na Áureo
              </h3>

              <ul className="mt-7 divide-y divide-[#F4F3EF]/8 border-t border-[#B89552]/20">
                {AUREO_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 py-3.5 text-[14.5px] font-medium text-[#F4F3EF]"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#B89552]/18 text-[#D3B675]">
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal delayMs={110} className="mt-10 text-center">
          <a
            href="#planos"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#B89552]/35 bg-[#B89552]/10 px-6 text-[13.5px] font-medium text-[#D3B675] transition-colors hover:border-[#B89552]/60 hover:bg-[#B89552]/18 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89552]"
          >
            <span>Conhecer os planos</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
