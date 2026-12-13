interface BotanicalLogoProps {
  className?: string;
  size?: 'nav' | 'footer' | 'splash';
}

export function BotanicalLogo({
  className = '',
  size = 'nav',
}: BotanicalLogoProps) {
  const heightClass =
    size === 'splash'
      ? 'h-24 sm:h-28'
      : size === 'footer'
        ? 'h-16 sm:h-20'
        : 'h-10 sm:h-12';

  return (
    <div className={`inline-flex items-center ${className}`}>
      <picture>
        <source srcSet="/images/logo-les-fleurs-optimized.webp" type="image/webp" />
        <img
          src="/images/logo-les-fleurs-optimized.png"
          alt="Restaurant Les Fleurs — مطعم الزهور"
          width={432}
          height={288}
          decoding="async"
          className={`${heightClass} w-auto object-contain drop-shadow-[0_2px_10px_rgba(212,175,55,0.28)]`}
        />
      </picture>
    </div>
  );
}
