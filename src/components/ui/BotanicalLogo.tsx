interface BotanicalLogoProps {
  className?: string;
  size?: 'nav' | 'footer';
}

export function BotanicalLogo({
  className = '',
  size = 'nav',
}: BotanicalLogoProps) {
  const heightClass = size === 'footer' ? 'h-16 sm:h-20' : 'h-10 sm:h-12';

  return (
    <div className={`inline-flex items-center ${className}`}>
      <img
        src="/images/logo-les-fleurs.png"
        alt="Restaurant Les Fleurs — مطعم الزهور"
        className={`${heightClass} w-auto object-contain drop-shadow-[0_2px_10px_rgba(212,175,55,0.28)]`}
      />
    </div>
  );
}
