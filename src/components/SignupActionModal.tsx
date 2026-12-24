import { useEffect } from 'react';
import { ExternalLink, Info, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface SignupActionModalProps {
  isOpen: boolean;
  planContext: 'general' | 'monthly' | 'annual';
  onClose: () => void;
}

const PLAN_LABELS: Record<SignupActionModalProps['planContext'], string> = {
  general: 'Acesso à plataforma Áureo Capital',
  monthly: 'Plano Mensal — R$ 99,90 por mês',
  annual: 'Plano Anual — R$ 897,00 por ano',
};

/**
 * Exibido somente quando `SITE_CONFIG.APP_SIGNUP_URL` ainda não foi configurado.
 * Evita links quebrados, rotas inventadas ou checkout paralelo fictício.
 */
export function SignupActionModal({ isOpen, planContext, onClose }: SignupActionModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="signup-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-[#F4F3EF]/12 bg-[#111315] p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar aviso"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#A6A9AE] transition-colors hover:bg-[#191C20] hover:text-[#F4F3EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89552]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B89552]/30 bg-[#B89552]/10 text-[#D3B675]">
          <Info className="h-5 w-5" strokeWidth={1.75} />
        </div>

        <p className="mb-1 text-xs font-medium text-[#D3B675]">{PLAN_LABELS[planContext]}</p>
        <h3
          id="signup-modal-title"
          className="text-xl font-semibold tracking-[-0.02em] text-[#F4F3EF]"
        >
          Link de cadastro pendente de configuração
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#A6A9AE]">
          Para manter o encaminhamento seguro ao fluxo oficial de assinatura existente, nenhum
          endereço foi inventado e nenhum checkout paralelo foi criado.
        </p>

        <div className="mt-4 rounded-xl border border-[#F4F3EF]/8 bg-[#090A0B] p-4 text-xs leading-relaxed text-[#A6A9AE]">
          <p className="font-medium text-[#F4F3EF]">Pendência para publicação</p>
          <p className="mt-1">
            Configure a constante{' '}
            <code className="rounded bg-[#191C20] px-1.5 py-0.5 font-mono text-[#D3B675]">
              APP_SIGNUP_URL
            </code>{' '}
            em{' '}
            <code className="rounded bg-[#191C20] px-1.5 py-0.5 font-mono text-[#F4F3EF]">
              src/config/site.ts
            </code>{' '}
            com a rota pública oficial da plataforma.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
          <a
            href={SITE_CONFIG.platformReferenceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#F4F3EF]/14 bg-[#191C20] px-4 text-sm font-medium text-[#F4F3EF] transition-colors hover:border-[#F4F3EF]/25 hover:bg-[#20242A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89552]"
          >
            <span>Abrir plataforma publicada</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#A6A9AE]" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-[#B89552] px-5 text-sm font-semibold text-[#090A0B] transition-colors hover:bg-[#D3B675] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D3B675]"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
