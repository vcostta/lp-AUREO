import { useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import type { ScreenshotAsset } from '../config/site';

interface ScreenImageProps {
  asset: ScreenshotAsset;
  priority?: boolean;
  className?: string;
}

function ScreenImage({ asset, priority = false, className = '' }: ScreenImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-[#111315] p-3 text-center text-[#A6A9AE] ${className}`}
      >
        {asset.orientation === 'desktop' ? (
          <Monitor className="h-6 w-6 text-[#B89552]/70" strokeWidth={1.5} />
        ) : (
          <Smartphone className="h-5 w-5 text-[#B89552]/70" strokeWidth={1.5} />
        )}
        <p className="text-[11px] leading-tight">{asset.label}</p>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`block h-full w-full object-contain bg-[#090A0B] ${className}`}
    />
  );
}

interface DesktopFrameProps {
  asset: ScreenshotAsset;
  priority?: boolean;
  className?: string;
}

export function DesktopFrame({ asset, priority = false, className = '' }: DesktopFrameProps) {
  return (
    <div className={`w-full ${className}`}>
      <div className="rounded-[12px] border border-[#F4F3EF]/12 bg-[#111315] p-1 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.92)] sm:rounded-[18px] sm:p-1.5 lg:rounded-[22px] lg:p-2">
        <div
          className="relative w-full overflow-hidden rounded-[9px] border border-[#F4F3EF]/6 bg-[#090A0B] sm:rounded-[12px] lg:rounded-[15px]"
          style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
        >
          <ScreenImage asset={asset} priority={priority} />
        </div>
      </div>
      {/* Base sutil de notebook */}
      <div aria-hidden="true" className="mx-auto h-1.5 w-[90%] sm:h-2 lg:h-2.5">
        <div className="h-full w-full rounded-b-lg border-x border-b border-[#F4F3EF]/10 bg-gradient-to-b from-[#1A1D22] to-[#0E1012] sm:rounded-b-xl" />
        <div className="mx-auto -mt-px h-0.5 w-12 rounded-b bg-[#262A31] sm:h-1 sm:w-20 lg:w-24" />
      </div>
    </div>
  );
}

interface MobileFrameProps {
  asset: ScreenshotAsset;
  priority?: boolean;
  className?: string;
}

export function MobileFrame({ asset, priority = false, className = '' }: MobileFrameProps) {
  return (
    <div
      className={`rounded-[14px] border border-[#F4F3EF]/18 bg-[#111315] p-[3px] shadow-[0_20px_50px_-14px_rgba(0,0,0,0.98)] sm:rounded-[22px] sm:p-1.5 lg:rounded-[28px] lg:p-2 ${className}`}
    >
      <div
        className="relative w-full overflow-hidden rounded-[11px] border border-[#F4F3EF]/8 bg-[#090A0B] sm:rounded-[17px] lg:rounded-[21px]"
        style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
      >
        <ScreenImage asset={asset} priority={priority} />
      </div>
    </div>
  );
}

interface ProductMockupProps {
  desktopAsset: ScreenshotAsset;
  mobileAsset: ScreenshotAsset;
  priority?: boolean;
  className?: string;
}

/**
 * Composição Notebook + Smartphone lado a lado em TODOS os viewports (desktop, tablet e mobile).
 *
 * Proporção geométrica verificada:
 * - Notebook (`1364/704 = 1.9375`) ocupando ~85% da largura -> altura ≈ 0.439 × largura total.
 * - Smartphone (`672/1454 = 0.462`) ocupando ~20% da largura -> altura ≈ 0.433 × largura total.
 * Ambos mantêm alturas praticamente idênticas, sobreposição lateral elegante e zero cortes.
 */
export function ProductMockup({
  desktopAsset,
  mobileAsset,
  priority = false,
  className = '',
}: ProductMockupProps) {
  return (
    <div className={`relative isolate mx-auto w-full ${className}`}>
      <div className="relative w-full pr-[13%] sm:pr-[12%] lg:pr-[11%]">
        {/* Glow sutil de profundidade atrás dos dispositivos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[10%] top-[6%] -z-10 h-[82%] rounded-full bg-[#B89552]/[0.08] blur-[64px]"
        />

        {/* Notebook atrás */}
        <DesktopFrame asset={desktopAsset} priority={priority} />

        {/* Smartphone à frente, sobreposto na lateral direita */}
        <div className="absolute -bottom-1 right-0 z-10 w-[20.5%] max-w-[216px] sm:-bottom-2 sm:w-[20%] lg:-bottom-3">
          <MobileFrame asset={mobileAsset} priority={priority} />
        </div>
      </div>
    </div>
  );
}
