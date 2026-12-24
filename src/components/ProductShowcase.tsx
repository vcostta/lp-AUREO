import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { SHOWCASE_MODULES } from '../data/platform';
import { ProductMockup } from './ProductMockup';
import { Reveal } from './Reveal';

/**
 * Demonstração interativa dos módulos.
 * - Desktop (`lg:`): notebook + smartphone ficam fixos (`sticky`) acompanhando a rolagem e as abas.
 * - Tablet/Mobile: mantém notebook + smartphone LADO A LADO em cada módulo, sem empilhar.
 */
export function ProductShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;

    const mq = window.matchMedia('(min-width: 1024px)');
    if (!mq.matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.stepIndex);
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      {
        rootMargin: '-38% 0px -38% 0px',
        threshold: 0.01,
      }
    );

    stepRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const handleSelectModule = (index: number) => {
    setActiveIndex(index);
    const target = stepRefs.current[index];
    if (target && window.innerWidth >= 1024) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const activeModule = SHOWCASE_MODULES[activeIndex];

  return (
    <section
      id="demonstracao"
      className="relative bg-[#0D0E10] py-20 sm:py-28 lg:py-32"
    >
      <div className="aureo-divider absolute inset-x-0 top-0" />

      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-[720px] text-center">
          <p className="text-[13px] font-medium text-[#D3B675]">Por dentro da Áureo</p>
          <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F4F3EF] sm:text-[42px] lg:text-[48px]">
            Tudo o que sua operação precisa, em um só lugar.
          </h2>
          <p className="mx-auto mt-3.5 max-w-[54ch] text-[15px] leading-[1.6] text-[#A6A9AE] sm:text-[16px]">
            Navegue pelos módulos no computador e no celular de forma integrada.
          </p>
        </Reveal>

        {/* Seletor interativo de módulos (funciona em mobile com scroll horizontal suave e desktop centralizado) */}
        <div className="mt-9 flex justify-center">
          <div
            role="tablist"
            aria-label="Módulos da plataforma Áureo Capital"
            className="flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-[#F4F3EF]/8 bg-[#111315] p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:justify-center"
          >
            {SHOWCASE_MODULES.map((mod, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={mod.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleSelectModule(idx)}
                  className={`inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 text-[12.5px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89552] sm:px-4 sm:text-[13px] ${
                    isActive
                      ? 'bg-[#B89552] text-[#090A0B]'
                      : 'text-[#A6A9AE] hover:bg-[#191C20] hover:text-[#F4F3EF]'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#090A0B]/75' : 'text-[#747980]'
                    }`}
                  >
                    {mod.index}
                  </span>
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop: sticky showcase + etapas sincronizadas com rolagem */}
        <div className="mt-14 hidden grid-cols-12 items-start gap-12 lg:grid">
          <div className="col-span-4 space-y-4">
            {SHOWCASE_MODULES.map((mod, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={mod.id}
                  data-step-index={idx}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer rounded-2xl border p-6 transition-all duration-300 ${
                    isActive
                      ? 'border-[#B89552]/38 bg-[#15181C] opacity-100'
                      : 'border-[#F4F3EF]/6 bg-transparent opacity-45 hover:opacity-80'
                  }`}
                  style={{ minHeight: '205px' }}
                >
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono font-medium text-[#D3B675] tabular-nums">
                      {mod.index}
                    </span>
                    <span aria-hidden="true" className="text-[#747980]">
                      ·
                    </span>
                    <span className={isActive ? 'text-[#F4F3EF]' : 'text-[#A6A9AE]'}>
                      {mod.label}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-[18.5px] font-semibold leading-snug tracking-[-0.02em] text-[#F4F3EF]">
                    {mod.title}
                  </h3>

                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#A6A9AE]">
                    {mod.description}
                  </p>

                  <ul className="mt-3.5 space-y-1.5">
                    {mod.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2 text-[12.5px] text-[#F4F3EF]/85"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#B89552]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="col-span-8 lg:sticky lg:top-28">
            <div className="rounded-3xl border border-[#F4F3EF]/8 bg-[#090A0B]/70 p-6 xl:p-8">
              <div className="mb-5 flex items-center justify-between gap-4 border-b border-[#F4F3EF]/8 pb-3">
                <div className="flex items-center gap-2 text-xs text-[#A6A9AE]">
                  <span className="font-mono text-[#D3B675] tabular-nums">
                    {activeModule.index} / {String(SHOWCASE_MODULES.length).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true" className="text-[#747980]">
                    ·
                  </span>
                  <span className="font-medium text-[#F4F3EF]">{activeModule.label}</span>
                </div>
              </div>

              <div className="animate-screen-fade" key={`desktop-pair-${activeModule.id}`}>
                <ProductMockup
                  desktopAsset={activeModule.desktopImage}
                  mobileAsset={activeModule.mobileImage}
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Tablet/Mobile: módulo selecionado com Notebook e Smartphone LADO A LADO */}
        <div className="mt-8 lg:hidden">
          <div className="rounded-2xl border border-[#F4F3EF]/8 bg-[#111315] p-4 sm:rounded-3xl sm:p-6">
            <div className="flex items-center justify-between gap-3 border-b border-[#F4F3EF]/8 pb-3">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono font-medium text-[#D3B675] tabular-nums">
                  {activeModule.index} / {String(SHOWCASE_MODULES.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="text-[#747980]">
                  ·
                </span>
                <span className="font-medium text-[#F4F3EF]">{activeModule.label}</span>
              </div>
            </div>

            <div
              className="animate-screen-fade mt-5"
              key={`mobile-pair-${activeModule.id}`}
            >
              <ProductMockup
                desktopAsset={activeModule.desktopImage}
                mobileAsset={activeModule.mobileImage}
                priority
              />
            </div>

            <div className="mt-6">
              <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[#F4F3EF] sm:text-xl">
                {activeModule.title}
              </h3>

              <p className="mt-2 text-[14px] leading-relaxed text-[#A6A9AE]">
                {activeModule.description}
              </p>

              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {activeModule.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-center gap-2 text-[13px] text-[#F4F3EF]/90"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#B89552]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="aureo-divider absolute inset-x-0 bottom-0" />
    </section>
  );
}
