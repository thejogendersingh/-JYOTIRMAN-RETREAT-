import jyotirmanLogo from '../../assets/JYOTIRMAN Retreat Farmstay Logo.png';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <img
      src={jyotirmanLogo}
      alt="Jyotirman Retreat Farmstay"
      className={`w-auto object-contain transition-all duration-300 select-none ${
        compact ? 'h-9 sm:h-10' : 'h-10 sm:h-12 md:h-13'
      } ${
        isLight
          ? 'brightness-0 invert drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]'
          : 'mix-blend-multiply'
      }`}
    />
  );
}
