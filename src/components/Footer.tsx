import { ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onSignupClick: (context: 'general' | 'monthly' | 'annual') => void;
}

export function Footer({ onSignupClick }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#F4F3EF]/8 bg-[#090A0B] pt-16 pb-12">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89552]"
            >
              <BrandMark size="md" />
            </a>

            <p className="mt-4 max-w-[38ch] text-[13.5px] leading-[1.65] text-[#A6A9AE]">
              Plataforma de gestão para operações de crédito. Clientes, contratos, parcelas,
              rotas e relatórios em um único ambiente.
            </p>

            <p className="mt-4 max-w-[44ch] text-[12px] leading-relaxed text-[#747980]">
              A Áureo Capital não é um banco nem instituição financeira regulada e não garante
              retorno financeiro ou redução de inadimplência.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.02em] text-[#F4F3EF]">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#A6A9AE]">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#F4F3EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89552]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.02em] text-[#F4F3EF]">
              Plataforma
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#A6A9AE]">
              <li>
                <button
                  type="button"
                  onClick={() => onSignupClick('general')}
                  className="transition-colors hover:text-[#D3B675] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89552]"
                >
                  Cadastro e assinatura
                </button>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.platformReferenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F3EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89552]"
                >
                  <span>Acessar plataforma</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#747980]" />
                </a>
              </li>
              <li>
                {SITE_CONFIG.LEGAL_URLS.privacyPolicy ? (
                  <a
                    href={SITE_CONFIG.LEGAL_URLS.privacyPolicy}
                    className="transition-colors hover:text-[#F4F3EF]"
                  >
                    Política de privacidade
                  </a>
                ) : (
                  <span className="text-[#747980]">
                    Política de privacidade (pendente)
                  </span>
                )}
              </li>
              <li>
                {SITE_CONFIG.LEGAL_URLS.termsOfUse ? (
                  <a
                    href={SITE_CONFIG.LEGAL_URLS.termsOfUse}
                    className="transition-colors hover:text-[#F4F3EF]"
                  >
                    Termos de uso
                  </a>
                ) : (
                  <span className="text-[#747980]">Termos de uso (pendente)</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#F4F3EF]/8 pt-7 text-[12px] text-[#747980] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Áureo Capital. Todos os direitos reservados.</p>
          <p>Tecnologia e gestão para operações de crédito.</p>
        </div>
      </div>
    </footer>
  );
}
