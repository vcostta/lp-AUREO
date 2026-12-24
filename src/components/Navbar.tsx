import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BrandMark } from './BrandMark';
import { MobileMenu } from './MobileMenu';

interface NavbarProps {
  onSignupClick: (context: 'general' | 'monthly' | 'annual') => void;
}

const TOP_ALWAYS_VISIBLE_Y = 80;
const SCROLL_HIDE_START_Y = 110;
const HIDE_DELTA_THRESHOLD = 10;
const SHOW_DELTA_THRESHOLD = 8;

/**
 * Smart Sticky Navbar:
 * - Visível no carregamento inicial e próximo ao topo.
 * - Ao rolar para baixo (além da tolerância mínima), recolhe suavemente para cima.
 * - Ao rolar para cima, reaparece suavemente preservando fundo translúcido e blur.
 * - Permanece travada visível enquanto o menu mobile estiver aberto ou em foco por teclado.
 */
export function Navbar({ onSignupClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const lastScrollYRef = useRef(0);
  const tickingRef = useRef(false);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const updateNavbar = () => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollYRef.current;

      setIsScrolled(currentY > 28);

      // Menu aberto: nunca esconder a navbar
      if (isMobileOpen) {
        setIsVisible(true);
        lastScrollYRef.current = currentY;
        tickingRef.current = false;
        return;
      }

      // Próximo ao topo: manter sempre visível
      if (currentY <= TOP_ALWAYS_VISIBLE_Y) {
        setIsVisible(true);
        lastScrollYRef.current = currentY;
        tickingRef.current = false;
        return;
      }

      // Rolagem para baixo além da tolerância -> ocultar
      if (delta > HIDE_DELTA_THRESHOLD && currentY > SCROLL_HIDE_START_Y) {
        setIsVisible(false);
        lastScrollYRef.current = currentY;
      }
      // Rolagem para cima além da tolerância -> mostrar
      else if (delta < -SHOW_DELTA_THRESHOLD) {
        setIsVisible(true);
        lastScrollYRef.current = currentY;
      }

      tickingRef.current = false;
    };

    const onScroll = () => {
      if (!tickingRef.current) {
        tickingRef.current = true;
        window.requestAnimationFrame(updateNavbar);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isMobileOpen]);

  // Ao fechar o menu mobile, sincroniza a referência de scroll para evitar saltos
  const handleCloseMobile = () => {
    setIsMobileOpen(false);
    lastScrollYRef.current = Math.max(0, window.scrollY);
    setIsVisible(true);
  };

  const shouldShow = isVisible || isMobileOpen;

  return (
    <>
      <header
        onFocus={() => setIsVisible(true)}
        className={`fixed inset-x-0 top-0 z-[50] transition-[transform,opacity,background-color,border-color,backdrop-filter] duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
          shouldShow
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-full opacity-0'
        } ${
          isScrolled || isMobileOpen
            ? 'border-b border-[#F4F3EF]/8 bg-[#090A0B]/84 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-6 lg:h-[72px] lg:px-8">
          <a
            href="#inicio"
            aria-label="Áureo Capital — voltar ao início"
            className="inline-flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89552]"
          >
            <BrandMark size="sm" />
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 lg:flex"
          >
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 text-[13.5px] font-medium text-[#A6A9AE] transition-colors duration-200 hover:text-[#F4F3EF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89552]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => onSignupClick('general')}
              className="hidden h-10 items-center justify-center whitespace-nowrap shrink-0 rounded-full border border-[#B89552]/40 bg-[#B89552] px-5 text-[13px] font-semibold text-[#090A0B] transition-all duration-200 hover:bg-[#D3B675] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D3B675] lg:inline-flex"
            >
              Conhecer a plataforma
            </button>

            <button
              type="button"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isMobileOpen ? 'Fechar menu' : 'Abrir menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#F4F3EF]/10 bg-[#111315]/80 text-[#F4F3EF] transition-colors hover:border-[#F4F3EF]/20 hover:bg-[#191C20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89552] lg:hidden"
            >
              {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileOpen}
        onClose={handleCloseMobile}
        onSignupClick={onSignupClick}
      />
    </>
  );
}
