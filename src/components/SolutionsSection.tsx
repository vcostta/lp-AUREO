import { Check } from 'lucide-react';
import { SOLUTION_PILLARS } from '../data/platform';
import { DesktopFrame, ProductMockup } from './ProductMockup';
import { Reveal } from './Reveal';

export function SolutionsSection() {
  return (
    <section id="plataforma" className="relative py-20 sm:py-28 lg:py-32">
      <div className="aureo-divider mx-auto mb-20 max-w-[1200px] sm:mb-28" />

      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-[700px] text-center">
          <p className="text-[13px] font-medium text-[#D3B675]">A solução na prática</p>
          <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F4F3EF] sm:text-[42px] lg:text-[48px]">
            Uma operação mais organizada começa com uma visão completa.
          </h2>
        </Reveal>

        <div className="mt-16 space-y-20 sm:mt-24 sm:space-y-24 lg:space-y-28">
          {SOLUTION_PILLARS.map((pillar) => {
            const isImageLeft = pillar.layout === 'image-left';

            return (
              <Reveal key={pillar.index}>
                <article className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
                  {/* Texto */}
                  <div
                    className={`lg:col-span-5 ${
                      isImageLeft ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs text-[#A6A9AE]">
                      <span className="font-mono text-[#D3B675] tabular-nums">{pillar.index}</span>
                      <span aria-hidden="true" className="text-[#747980]">
                        ·
                      </span>
                      <span>{pillar.label}</span>
                    </div>

                    <h3 className="mt-3 text-balance text-[25px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F4F3EF] sm:text-[32px]">
                      {pillar.title}
                    </h3>

                    <p className="mt-3.5 text-[15px] leading-[1.6] text-[#A6A9AE]">
                      {pillar.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#F4F3EF]/8 pt-5">
                      {pillar.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] leading-snug text-[#F4F3EF]/90"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#B89552]"
                            strokeWidth={2}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {pillar.note && (
                      <p className="mt-4 text-[12px] leading-relaxed text-[#747980]">
                        {pillar.note}
                      </p>
                    )}
                  </div>

                  {/* Visual: side-by-side preservado também no mobile */}
                  <div
                    className={`lg:col-span-7 ${isImageLeft ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    {pillar.mobileImage ? (
                      <ProductMockup
                        desktopAsset={pillar.desktopImage}
                        mobileAsset={pillar.mobileImage}
                      />
                    ) : (
                      <DesktopFrame asset={pillar.desktopImage} />
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
