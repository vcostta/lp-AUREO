import { ArrowRight } from 'lucide-react';
import { SCREENSHOTS, SITE_CONFIG } from '../config/site';
import { ProductMockup } from './ProductMockup';

interface HeroProps {
  onSignupClick: (context: 'general' | 'monthly' | 'annual') => void;
}

export function Hero({ onSignupClick }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-x-clip pb-16 pt-28 sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-40"
    >
      {/* Fundo arquitetural sutil */}
      <div
        aria-hidden="true"
        className="aureo-hero-glow animate-ambient pointer-events-none absolute inset-x-0 top-0 -z-30 h-[760px]"
      />
      <div
        aria-hidden="true"
        className="aureo-grid-bg pointer-events-none absolute inset-x-0 top-0 -z-20 h-[620px]"
      />

      {/* Assinatura visual oficial do urso iluminado (atrás do conteúdo, sem competir com o texto) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-14 -z-10 flex justify-center overflow-hidden opacity-75 sm:top-10 sm:opacity-90 lg:top-6 lg:opacity-100"
      >
        <div className="relative flex items-center justify-center">
          {/* Halo âmbar difuso acompanhando a região central do símbolo */}
          <div className="absolute h-[260px] w-[260px] rounded-full bg-[#B89552]/[0.14] blur-[90px] sm:h-[380px] sm:w-[380px] lg:h-[480px] lg:w-[480px] lg:blur-[120px]" />
          <img
            src={SITE_CONFIG.OFFICIAL_BEAR_HERO_PATH}
            alt=""
            width={586}
            height={626}
            decoding="async"
            referrerPolicy="no-referrer"
            className="aureo-hero-bear h-auto w-[290px] select-none object-contain sm:w-[420px] lg:w-[520px]"
          />
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[820px] text-center">
          <p className="animate-hero-1 mb-5 text-[13px] font-medium tracking-[0.01em] text-[#D3B675]">
            Gestão para operações de crédito
          </p>

          <h1 className="animate-hero-2 text-balance text-[36px] font-semibold leading-[1.06] tracking-[-0.04em] text-[#F4F3EF] sm:text-[54px] lg:text-[70px]">
            Sua operação de crédito sob controle.{' '}
            <span className="text-[#D3B675]">Em um só lugar.</span>
          </h1>

          <p className="animate-hero-3 mx-auto mt-6 max-w-[590px] text-[15.5px] leading-[1.6] text-[#A6A9AE] sm:text-[18px]">
            Organize clientes, contratos, parcelas, recebimentos e cobranças em uma plataforma
            desenvolvida para a rotina de quem trabalha com crédito.
          </p>

          <div className="animate-hero-3 mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={() => onSignupClick('general')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#B89552] px-7 text-[14px] font-semibold text-[#090A0B] transition-all duration-200 hover:bg-[#D3B675] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D3B675]"
            >
              <span>Conhecer a plataforma</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="#planos"
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-full border border-[#F4F3EF]/14 bg-[#111315]/70 px-7 text-[14px] font-medium text-[#F4F3EF] backdrop-blur-md transition-colors duration-200 hover:border-[#F4F3EF]/28 hover:bg-[#191C20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89552]"
            >
              Ver planos
            </a>
          </div>
        </div>

        {/* Composição Notebook + Smartphone mantida lado a lado em todos os viewports */}
        <div className="animate-hero-4 mt-12 sm:mt-16 lg:mt-20">
          <ProductMockup
            desktopAsset={SCREENSHOTS.dashboardDesktop}
            mobileAsset={SCREENSHOTS.dashboardMobile}
            priority
          />
        </div>
      </div>

      <div className="aureo-divider mx-auto mt-16 max-w-[1200px] sm:mt-24" />
    </section>
  );
}
