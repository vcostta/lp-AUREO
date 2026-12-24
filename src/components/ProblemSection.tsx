import {
  AlertCircle,
  CalendarClock,
  Check,
  FileSpreadsheet,
  FolderSearch,
  Wallet,
} from 'lucide-react';
import { Reveal } from './Reveal';

const KEY_PAINS = [
  {
    icon: FileSpreadsheet,
    title: 'Planilhas espalhadas',
    line: 'Clientes e contratos divididos em arquivos diferentes.',
  },
  {
    icon: CalendarClock,
    title: 'Parcelas fora do radar',
    line: 'Vencimentos que passam despercebidos no dia a dia.',
  },
  {
    icon: FolderSearch,
    title: 'Dificuldade para saber o saldo',
    line: 'Conferência manual para calcular quanto falta receber.',
  },
  {
    icon: AlertCircle,
    title: 'Cobranças na memória',
    line: 'Atrasos e retornos dependendo de anotações soltas.',
  },
  {
    icon: Wallet,
    title: 'Pouca clareza de caixa',
    line: 'Informações desatualizadas dificultam enxergar a operação.',
  },
] as const;

const CONNECTED_OUTCOMES = [
  'Clientes organizados',
  'Contratos centralizados',
  'Parcelas acompanhadas',
  'Recebimentos identificados',
  'Cobranças mais organizadas',
  'Caixa e relatórios em uma única visão',
] as const;

export function ProblemSection() {
  return (
    <section id="dores" className="py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        {/* Parte A — O problema */}
        <Reveal className="mx-auto max-w-[820px] text-center">
          <p className="text-[13px] font-medium text-[#D3B675]">Onde a operação trava</p>
          <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F4F3EF] sm:text-[42px] lg:text-[48px]">
            Uma operação desorganizada não perde apenas tempo.{' '}
            <span className="text-[#D3B675]">Ela perde visibilidade sobre o próprio dinheiro.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {KEY_PAINS.map((pain, idx) => {
            const Icon = pain.icon;
            return (
              <Reveal key={pain.title} delayMs={idx * 45} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-[#F4F3EF]/8 bg-[#111315] p-5 transition-colors hover:border-[#F4F3EF]/16">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D56A6A]/25 bg-[#D56A6A]/10 text-[#D56A6A]">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 text-[15.5px] font-semibold tracking-[-0.015em] text-[#F4F3EF]">
                    {pain.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-snug text-[#A6A9AE]">
                    {pain.line}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Parte B — Preparação para a solução */}
        <Reveal delayMs={100} className="mt-14 lg:mt-16">
          <div className="rounded-3xl border border-[#B89552]/22 bg-[#111315] p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#D3B675]">Outro padrão de gestão</p>
                <h3 className="mt-2 text-balance text-[24px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#F4F3EF] sm:text-[28px]">
                  Quando todas as informações estão conectadas, sua operação muda.
                </h3>
              </div>

              <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:col-span-7">
                {CONNECTED_OUTCOMES.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[14.5px] font-medium text-[#F4F3EF]/92"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#B89552]/16 text-[#D3B675]">
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
