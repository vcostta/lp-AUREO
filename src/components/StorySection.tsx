import { Reveal } from './Reveal';

export function StorySection() {
  return (
    <section
      id="sobre"
      className="relative bg-[#0D0E10] py-24 sm:py-32 lg:py-36"
    >
      <div className="aureo-divider absolute inset-x-0 top-0" />

      <div className="mx-auto max-w-[1100px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#D3B675]">Origem da plataforma</p>
            <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F4F3EF] sm:text-[42px]">
              Criada a partir de uma necessidade real.
            </h2>
          </Reveal>

          <Reveal delayMs={90} className="lg:col-span-7">
            <div className="space-y-6 text-[16px] leading-[1.75] text-[#A6A9AE] sm:text-[18px]">
              <p className="text-[#F4F3EF]">
                A plataforma nasceu dentro de uma operação de crédito.
              </p>
              <p>
                A rotina exigia organização constante de clientes, contratos, parcelas,
                recebimentos e cobranças. Com informações dispersas e processos manuais, surgiu
                a necessidade concreta de uma solução capaz de centralizar a operação em um
                único ambiente.
              </p>
              <p>
                A partir dessa experiência prática, foi desenvolvida uma ferramenta pensada
                para resolver problemas reais de gestão — não um software genérico adaptado às
                pressas para um mercado diferente.
              </p>
              <p>
                A Áureo Capital atua em duas frentes — fornecimento de créditos e assinatura da
                plataforma de gestão — e transformou o aprendizado do dia a dia operacional em
                uma estrutura tecnológica clara, organizada e utilizável por outros operadores.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#F4F3EF]/8 pt-8 sm:grid-cols-3">
              <div>
                <p className="text-sm font-semibold text-[#F4F3EF]">Foco operacional</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#747980]">
                  Cada módulo responde a uma etapa concreta da carteira de crédito.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#F4F3EF]">Clareza de gestão</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#747980]">
                  Informação organizada para consultar vencimentos, parcelas e fluxo com agilidade.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#F4F3EF]">Sem promessas artificiais</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#747980]">
                  A Áureo é uma ferramenta de organização e gestão, não um banco nem garantidora de
                  retorno.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="aureo-divider absolute inset-x-0 bottom-0" />
    </section>
  );
}
