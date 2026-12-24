import { Building2, ClipboardList, EyeOff, Layers, Lock } from 'lucide-react';
import { PRIVACY_ITEMS, type PrivacyItem } from '../data/platform';
import { Reveal } from './Reveal';

function PrivacyIcon({ name }: { name: PrivacyItem['iconName'] }) {
  const cls = 'h-4 w-4 text-[#D3B675]';
  switch (name) {
    case 'layers':
      return <Layers className={cls} strokeWidth={1.75} />;
    case 'clipboardList':
      return <ClipboardList className={cls} strokeWidth={1.75} />;
    case 'eyeOff':
      return <EyeOff className={cls} strokeWidth={1.75} />;
    case 'building':
      return <Building2 className={cls} strokeWidth={1.75} />;
    case 'lock':
      return <Lock className={cls} strokeWidth={1.75} />;
  }
}

export function PrivacySection() {
  return (
    <section id="privacidade" className="py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#D3B675]">Organização e privacidade</p>
            <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F4F3EF] sm:text-[40px] lg:text-[44px]">
              Informações organizadas. Mais clareza para administrar.
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.65] text-[#A6A9AE]">
              Estruturar cadastros, histórico e visualização ajuda a manter o controle da rotina
              administrativa com mais discrição no uso diário.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {PRIVACY_ITEMS.map((item, idx) => (
              <Reveal
                key={item.title}
                delayMs={idx * 45}
                className={`rounded-2xl border border-[#F4F3EF]/8 bg-[#111315] p-6 ${
                  idx === PRIVACY_ITEMS.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F4F3EF]/8 bg-[#191C20]">
                  <PrivacyIcon name={item.iconName} />
                </span>
                <h3 className="mt-4 text-[16px] font-semibold tracking-[-0.015em] text-[#F4F3EF]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#A6A9AE]">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
