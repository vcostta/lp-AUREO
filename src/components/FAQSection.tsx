import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/platform';
import { Reveal } from './Reveal';

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="duvidas" className="py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[920px] px-5 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-[660px] text-center">
          <p className="text-[13px] font-medium text-[#D3B675]">Dúvidas frequentes</p>
          <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F4F3EF] sm:text-[42px]">
            Tudo o que você precisa saber antes de começar.
          </h2>
        </Reveal>

        <div className="mt-12 divide-y divide-[#F4F3EF]/8 border-y border-[#F4F3EF]/8">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const btnId = `faq-btn-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left text-[16px] font-medium leading-snug tracking-[-0.01em] text-[#F4F3EF] transition-colors hover:text-[#D3B675] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89552] sm:text-[17px]"
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F4F3EF]/10 bg-[#111315] text-[#A6A9AE] transition-transform duration-250 ${
                        isOpen ? 'rotate-45 border-[#B89552]/40 text-[#D3B675]' : ''
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  data-open={isOpen}
                  className="accordion-content"
                >
                  <div className="accordion-inner">
                    <p className="max-w-[68ch] pb-6 pr-12 text-[14.5px] leading-[1.7] text-[#A6A9AE] sm:text-[15px]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
