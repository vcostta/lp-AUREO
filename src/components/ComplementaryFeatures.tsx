import {
  Calendar,
  CheckCircle2,
  EyeOff,
  FileSpreadsheet,
  FileText,
  History,
  MessageSquare,
  Navigation,
  Smartphone,
} from 'lucide-react';
import { COMPLEMENTARY_TOOLS, type ComplementaryTool } from '../data/platform';
import { Reveal } from './Reveal';

function ToolIcon({ name }: { name: ComplementaryTool['iconName'] }) {
  const cls = 'h-5 w-5 text-[#D3B675]';
  switch (name) {
    case 'calendar':
      return <Calendar className={cls} strokeWidth={1.65} />;
    case 'checkCircle':
      return <CheckCircle2 className={cls} strokeWidth={1.65} />;
    case 'history':
      return <History className={cls} strokeWidth={1.65} />;
    case 'fileText':
      return <FileText className={cls} strokeWidth={1.65} />;
    case 'fileSpreadsheet':
      return <FileSpreadsheet className={cls} strokeWidth={1.65} />;
    case 'eyeOff':
      return <EyeOff className={cls} strokeWidth={1.65} />;
    case 'messageSquare':
      return <MessageSquare className={cls} strokeWidth={1.65} />;
    case 'navigation':
      return <Navigation className={cls} strokeWidth={1.65} />;
    case 'smartphone':
      return <Smartphone className={cls} strokeWidth={1.65} />;
  }
}

export function ComplementaryFeatures() {
  return (
    <section id="recursos" className="py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <Reveal className="max-w-[700px]">
          <p className="text-[13px] font-medium text-[#D3B675]">Recursos complementares</p>
          <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F4F3EF] sm:text-[42px] lg:text-[48px]">
            Ferramentas que acompanham a rotina da operação.
          </h2>
          <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.65] text-[#A6A9AE] sm:text-[16px]">
            Abaixo detalhamos com transparência cada funcionalidade confirmada — diferenciando o
            que acontece dentro da plataforma, o que utiliza ação assistida e o que encaminha
            para aplicativos externos.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-[#F4F3EF]/8 bg-[#F4F3EF]/8 sm:grid-cols-2 lg:grid-cols-3">
          {COMPLEMENTARY_TOOLS.map((tool, idx) => (
            <Reveal
              key={tool.title}
              delayMs={idx * 35}
              className="flex h-full flex-col bg-[#111315] p-6 transition-colors duration-200 hover:bg-[#15181C] sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#F4F3EF]/8 bg-[#191C20]">
                  <ToolIcon name={tool.iconName} />
                </span>
                <span className="pt-1 text-[11px] font-medium text-[#747980]">
                  {tool.kind}
                </span>
              </div>

              <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.015em] text-[#F4F3EF]">
                {tool.title}
              </h3>

              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#A6A9AE]">
                {tool.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
