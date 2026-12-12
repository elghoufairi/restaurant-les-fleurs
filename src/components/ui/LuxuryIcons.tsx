import type { SVGProps } from 'react';
import type { GalleryCategoryId, MenuCategoryId } from '../../types/restaurant';

export interface LuxuryIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

const baseProps = (size: number, className = ''): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  className,
});

/** Signature Restaurant Les Fleurs Lotus Blossom Icon */
export function LotusBlossomIcon({ size = 20, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <path d="M12 4C14.2 7.4 14.2 11.2 12 14.5C9.8 11.2 9.8 7.4 12 4Z" />
      <path d="M12 14.5C14.5 11.2 17.8 9.2 20.5 9.5C19.6 13 16.8 15.4 12 15.8" />
      <path d="M12 14.5C9.5 11.2 6.2 9.2 3.5 9.5C4.4 13 7.2 15.4 12 15.8" />
      <path d="M5 17.5C7.2 18.8 9.6 19.2 12 19.2C14.4 19.2 16.8 18.8 19 17.5" />
      <circle cx="12" cy="16.5" r="1" fill="#E87532" stroke="none" />
    </svg>
  );
}

/** Luxury Fine-Dining Cloche Dome */
export function ClocheIcon({ size = 20, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <path d="M12 5.5V7" />
      <circle cx="12" cy="4.5" r="1" fill="#E87532" stroke="none" />
      <path d="M4.5 16.5C4.5 11.8 7.8 8 12 8C16.2 8 19.5 11.8 19.5 16.5" />
      <path d="M8.5 12C9.4 10.7 10.6 10 12 10" opacity="0.65" />
      <path d="M2.5 17.5H21.5" />
      <path d="M5 19.5H19" opacity="0.7" />
    </svg>
  );
}

/** Bespoke Moroccan Conical Tagine */
export function TagineIcon({ size = 20, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <path d="M10.5 5.2C10.5 4.4 11.2 3.8 12 3.8C12.8 3.8 13.5 4.4 13.5 5.2" />
      <path d="M12 5.2L6.2 14.5H17.8L12 5.2Z" />
      <path d="M4 15H20L18.5 19C18.2 19.6 17.6 20 17 20H7C6.4 20 5.8 19.6 5.5 19L4 15Z" />
      <circle cx="12" cy="11.2" r="0.9" fill="#E87532" stroke="none" />
    </svg>
  );
}

/** Artisan Culinary Soup / Entrée Bowl */
export function SoupBowlIcon({ size = 20, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <path d="M8.5 5.5C8.5 6.8 9.5 7.2 9.5 8.5" opacity="0.75" />
      <path d="M12 4.5C12 6 13 6.5 13 8" stroke="#E87532" />
      <path d="M15.5 5.5C15.5 6.8 14.5 7.2 14.5 8.5" opacity="0.75" />
      <path d="M4 11.5H20C20 16.2 16.5 19.2 12 19.2C7.5 19.2 4 16.2 4 11.5Z" />
      <path d="M7.5 20.5H16.5" opacity="0.7" />
    </svg>
  );
}

/** Coastal Seafood & Wave Crest */
export function SeafoodWaveIcon({ size = 20, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <path d="M4 11.5C6.5 7.8 11.5 7.2 15.8 10.5L19.5 8.5V14.5L15.8 12.5C11.5 15.8 6.5 15.2 4 11.5Z" />
      <circle cx="8.2" cy="11.2" r="0.8" fill="#E87532" stroke="none" />
      <path d="M3.5 18.5C5.2 17.5 6.8 17.5 8.5 18.5C10.2 19.5 11.8 19.5 13.5 18.5C15.2 17.5 16.8 17.5 18.5 18.5" />
    </svg>
  );
}

/** Wood-Fired Flame & Grill Sear Icon */
export function FlameGrillIcon({ size = 20, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <path d="M12 3.5C14.8 6.8 17 9.4 17 12.8C17 15.8 14.8 18 12 18C9.2 18 7 15.8 7 12.8C7 10.6 8.2 8.7 9.6 7.2C9.8 8.9 10.7 9.8 11.6 10.1C11.2 7.8 11.3 5.5 12 3.5Z" />
      <path
        d="M12 11.5C13.1 12.7 13.7 13.7 13.7 14.8C13.7 15.9 12.9 16.7 12 16.7C11.1 16.7 10.3 15.9 10.3 14.8C10.3 13.7 10.9 12.7 12 11.5Z"
        stroke="#E87532"
      />
      <path d="M5 20.5H19" />
    </svg>
  );
}

/** Bistro Plate & Fork */
export function BistroPlateIcon({ size = 20, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4.5" opacity="0.7" />
      <path d="M9.5 10.5C10.6 9.3 12.8 9.2 14.2 10.5" stroke="#E87532" />
    </svg>
  );
}

/** Haute Patisserie Layered Dessert */
export function PatisserieIcon({ size = 20, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <path d="M12 4.5C13 5.8 13 7 12 8C11 7 11 5.8 12 4.5Z" stroke="#E87532" />
      <path d="M6.5 11.5C6.5 9.6 8.9 8.5 12 8.5C15.1 8.5 17.5 9.6 17.5 11.5" />
      <rect x="5" y="11.5" width="14" height="6.5" rx="1.5" />
      <path d="M5.5 14.8C7.5 13.8 9.5 15.8 12 14.8C14.5 13.8 16.5 15.8 18.5 14.8" opacity="0.75" />
      <path d="M3.5 20H20.5" />
    </svg>
  );
}

/** Morning Croissant & Sun Horizon */
export function BreakfastSunIcon({ size = 20, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <path d="M12 4V5.5" stroke="#E87532" />
      <path d="M6.5 6.5L7.6 7.6" stroke="#E87532" />
      <path d="M17.5 6.5L16.4 7.6" stroke="#E87532" />
      <path d="M5 15.5C5 11.9 8.1 9.5 12 9.5C15.9 9.5 19 11.9 19 15.5" />
      <path d="M9 10L10 15.2" opacity="0.7" />
      <path d="M15 10L14 15.2" opacity="0.7" />
      <path d="M3.5 16.5C6 18.8 18 18.8 20.5 16.5" />
    </svg>
  );
}

/** Moroccan Tea Glass & Mint Leaf */
export function MoroccanDrinkIcon({ size = 20, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <path d="M7.5 8.5H16.5L15.3 19C15.2 19.6 14.7 20 14.1 20H9.9C9.3 20 8.8 19.6 8.7 19L7.5 8.5Z" />
      <path d="M8.1 13.5H15.9" opacity="0.7" />
      <path d="M12 8.5C12.2 6.2 13.8 4.6 16.2 4.5C15.8 6.8 14.2 8.2 12 8.5Z" stroke="#E87532" />
    </svg>
  );
}

/** Four-Petal Menu Rosette */
export function RosetteGridIcon({ size = 20, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <rect x="4.5" y="4.5" width="6" height="6" rx="1.5" />
      <rect x="13.5" y="4.5" width="6" height="6" rx="1.5" />
      <rect x="4.5" y="13.5" width="6" height="6" rx="1.5" />
      <rect x="13.5" y="13.5" width="6" height="6" rx="1.5" stroke="#E87532" />
    </svg>
  );
}

/** Chef Craft Toque */
export function ChefCraftIcon({ size = 20, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <path d="M7 14.5V18.5C7 19.1 7.4 19.5 8 19.5H16C16.6 19.5 17 19.1 17 18.5V14.5" />
      <path d="M6.8 14.5C4.8 14.1 3.8 12.3 4.3 10.4C4.7 8.9 6.1 8 7.6 8.1C8.3 5.9 10.1 4.5 12 4.5C13.9 4.5 15.7 5.9 16.4 8.1C17.9 8 19.3 8.9 19.7 10.4C20.2 12.3 19.2 14.1 17.2 14.5H6.8Z" />
      <path d="M9.5 17H14.5" stroke="#E87532" />
    </svg>
  );
}

/** Warm Hospitality Stemware & Star */
export function HospitalityIcon({ size = 20, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <path d="M8 4.5H16L15.4 9.5C15.1 11.7 13.7 13 12 13C10.3 13 8.9 11.7 8.6 9.5L8 4.5Z" />
      <path d="M12 13V19.5" />
      <path d="M8.5 19.5H15.5" />
      <circle cx="12" cy="8.5" r="0.9" fill="#E87532" stroke="none" />
    </svg>
  );
}

/** Architectural Archway for Dining Salon */
export function ArchwayIcon({ size = 20, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <path d="M5 20V11C5 7.1 8.1 4 12 4C15.9 4 19 7.1 19 11V20" />
      <path d="M8.5 20V11.5C8.5 9.6 10.1 8 12 8C13.9 8 15.5 9.6 15.5 11.5V20" opacity="0.7" />
      <path d="M3.5 20H20.5" />
    </svg>
  );
}

/** Candlelight Table Lamp for Atmosphere */
export function CandlelightIcon({ size = 20, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <path
        d="M12 3.8C13.2 5.4 13.7 6.5 13.7 7.5C13.7 8.4 12.9 9.1 12 9.1C11.1 9.1 10.3 8.4 10.3 7.5C10.3 6.5 10.8 5.4 12 3.8Z"
        stroke="#E87532"
      />
      <rect x="9.2" y="11" width="5.6" height="8.5" rx="1" />
      <path d="M6.5 19.5H17.5" />
    </svg>
  );
}

/** Minimalist Instagram Crest Icon */
export function InstagramCrestIcon({ size = 18, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17" cy="7" r="1" fill="#E87532" stroke="none" />
    </svg>
  );
}

/** Minimal WhatsApp-style conversation crest */
export function WhatsAppCrestIcon({ size = 18, className = '', ...props }: LuxuryIconProps) {
  return (
    <svg {...baseProps(size, className)} {...props}>
      <path d="M20.5 11.8C20.5 16.3 16.7 19.9 12.2 19.9C10.7 19.9 9.3 19.5 8.1 18.8L3.5 20.2L4.9 15.8C4.1 14.5 3.7 13 3.7 11.5C3.7 7 7.5 3.4 12 3.4C16.5 3.4 20.5 7 20.5 11.8Z" />
      <path d="M9.2 7.8C9 7.8 8.6 7.9 8.3 8.3C8 8.7 7.5 9.5 7.5 10.7C7.5 11.9 8.4 13.2 8.7 13.6C9 14 10.7 16.5 13.4 17.5C15.7 18.4 16.1 18.1 16.6 18C17.1 17.9 18.2 17.3 18.4 16.7C18.7 16.1 18.7 15.5 18.6 15.4C18.5 15.3 18.1 15.1 17.5 14.8C16.9 14.5 16.3 14.2 15.8 14.4C15.4 14.6 15 15.2 14.7 15.5C14.4 15.8 14.1 15.8 13.6 15.6C13.1 15.3 11.8 14.8 10.7 13.8C9.9 13 9.4 12.1 9.2 11.7C9 11.3 9.2 11.1 9.4 10.9C9.6 10.7 9.8 10.4 10 10.1C10.2 9.8 10.1 9.5 10 9.3C9.9 9.1 9.4 8.1 9.2 7.8Z" stroke="#E87532" />
    </svg>
  );
}

/** Resolves the right custom culinary icon for any menu category */
export function MenuCategoryIcon({
  category,
  size = 16,
  className = '',
}: {
  category: MenuCategoryId;
  size?: number;
  className?: string;
}) {
  switch (category) {
    case 'all':
      return <RosetteGridIcon size={size} className={className} />;
    case 'entrees':
      return <SoupBowlIcon size={size} className={className} />;
    case 'poissons':
      return <SeafoodWaveIcon size={size} className={className} />;
    case 'grillades':
      return <FlameGrillIcon size={size} className={className} />;
    case 'marocain':
      return <TagineIcon size={size} className={className} />;
    case 'bistro':
      return <BistroPlateIcon size={size} className={className} />;
    case 'omelettes':
      return <BreakfastSunIcon size={size} className={className} />;
    case 'desserts':
      return <PatisserieIcon size={size} className={className} />;
    case 'boissons':
      return <MoroccanDrinkIcon size={size} className={className} />;
  }
}

/** Resolves the right custom icon for any gallery category */
export function GalleryCategoryIcon({
  category,
  size = 15,
  className = '',
}: {
  category: GalleryCategoryId;
  size?: number;
  className?: string;
}) {
  switch (category) {
    case 'all':
      return <RosetteGridIcon size={size} className={className} />;
    case 'interior':
      return <ArchwayIcon size={size} className={className} />;
    case 'food':
      return <ClocheIcon size={size} className={className} />;
    case 'seafood':
      return <SeafoodWaveIcon size={size} className={className} />;
    case 'grill':
      return <FlameGrillIcon size={size} className={className} />;
    case 'atmosphere':
      return <CandlelightIcon size={size} className={className} />;
  }
}
