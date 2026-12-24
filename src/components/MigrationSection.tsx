import { MIGRATION_STEPS } from '../data/platform';
import { Reveal } from './Reveal';

export function MigrationSection() {
  return (
    <section id="importacao" className="py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-[#F4F3EF]/10 bg-[#111315] p-7 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-medium text-[#D3B675]">Importação assistida</p>
                <h2 className="mt-3 text-balance text-[28px] font-semibold leading-[1.14] tracking-[-0.03em] text-[#F4F3EF] sm:text-[38px]">
                  Sua operação pode começar com mais organização.
                </h2>
                <p className="mt-4 text-[15px] leading-[1.65] text-[#A6A9AE]">
                  Se você já possui informações em planilhas ou outros controles, podemos
                  avaliar a possibilidade de organizar e importar seus dados para a plataforma.
                </p>
                <p className="mt-4 text-[13px] leading-relaxed text-[#747980]">
                  A importação assistida é avaliada caso a caso e depende de compatibilidade
                  técnica, formato dos arquivos e validação prévia. Não se trata de migração
                  automática de qualquer sistema nem de serviço ilimitado.
                </p>
              </div>

              <div className="lg:col-span-7">
                <ol className="divide-y divide-[#F4F3EF]/8 border-y border-[#F4F3EF]/8">
                  {MIGRATION_STEPS.map((step) => (
                    <li
                      key={step.index}
                      className="grid grid-cols-[36px_1fr] gap-4 py-4 sm:grid-cols-[44px_1fr] sm:py-5"
                    >
                      <span className="pt-0.5 font-mono text-xs font-medium text-[#D3B675] tabular-nums">
                        {step.index}
                      </span>
                      <div>
                        <h3 className="text-[15px] font-medium text-[#F4F3EF] sm:text-[16px]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-[#A6A9AE]">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
