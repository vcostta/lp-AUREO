import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSignupClick: (context: 'general' | 'monthly' | 'annual') => void;
}

export function MobileMenu({ isOpen, onClose, onSignupClick }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navegação"
      className="fixed inset-0 top-16 z-[60] flex flex-col justify-between bg-[#090A0B]/98 px-5 pb-8 pt-6 backdrop-blur-2xl lg:hidden"
    >
      <nav aria-label="Links mobile" className="flex flex-col divide-y divide-[#F4F3EF]/8">
        {SITE_CONFIG.navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={onClose}
            className="flex min-h-[52px] items-center justify-between text-lg font-medium tracking-[-0.015em] text-[#F4F3EF] transition-colors hover:text-[#D3B675] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89552]"
          >
            <span>{link.label}</span>
            <ArrowUpRight className="h-4 w-4 text-[#747980]" />
          </a>
        ))}
      </nav>

      <div className="space-y-3 border-t border-[#F4F3EF]/8 pt-6">
        <button
          type="button"
          onClick={() => {
            onClose();
            onSignupClick('general');
          }}
          className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#B89552] px-6 text-sm font-semibold text-[#090A0B] transition-colors hover:bg-[#D3B675] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D3B675]"
        >
          Conhecer a plataforma
        </button>
        <p className="text-center text-xs text-[#747980]">
          Plataforma web para operações de crédito · compatível com PWA
        </p>
      </div>
    </div>
  );
}
