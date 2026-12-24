import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface FinalCTAProps {
  onSignupClick: (context: 'general' | 'monthly' | 'annual') => void;
}

export function FinalCTA({ onSignupClick }: FinalCTAProps) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[#B89552]/28 bg-[#111315] px-6 py-16 text-center sm:px-12 sm:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(184,149,82,0.16),transparent_72%)]"
            />

            <div className="relative mx-auto max-w-[640px]">
              <h2 className="text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#F4F3EF] sm:text-[46px] lg:text-[52px]">
                Sua operação merece uma estrutura melhor.
              </h2>

              <p className="mx-auto mt-4 max-w-[46ch] text-[15.5px] leading-[1.6] text-[#A6A9AE] sm:text-[17px]">
                Centralize seus controles e acompanhe cada etapa da sua operação de crédito com
                mais clareza.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onSignupClick('general')}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#B89552] px-8 text-[14px] font-semibold text-[#090A0B] transition-all duration-200 hover:bg-[#D3B675] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D3B675] sm:w-auto"
                >
                  <span>Quero organizar minha operação</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#planos"
                  className="inline-flex min-h-[48px] w-full items-center justify-center whitespace-nowrap rounded-full border border-[#F4F3EF]/14 bg-[#090A0B]/60 px-7 text-[14px] font-medium text-[#F4F3EF] transition-colors hover:border-[#F4F3EF]/28 hover:bg-[#191C20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89552] sm:w-auto"
                >
                  Ver planos
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
