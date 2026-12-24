import { SITE_CONFIG } from '../config/site';

interface BrandMarkProps {
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Identidade oficial da Áureo Capital utilizando o símbolo do urso extraído
 * fielmente do arquivo oficial com fundo transparente.
 */
export function BrandMark({ size = 'sm', className = '' }: BrandMarkProps) {
  const iconHeight = size === 'md' ? 'h-9' : 'h-8';
  const textSize = size === 'md' ? 'text-[16px]' : 'text-[15px]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <img
        src={SITE_CONFIG.OFFICIAL_LOGO_PATH}
        alt="Símbolo oficial Áureo Capital"
        width={180}
        height={192}
        referrerPolicy="no-referrer"
        className={`${iconHeight} w-auto shrink-0 object-contain drop-shadow-[0_0_8px_rgba(184,149,82,0.28)]`}
      />
      <span className={`${textSize} font-semibold tracking-[-0.02em] text-[#F4F3EF]`}>
        Áureo Capital
      </span>
    </span>
  );
}
