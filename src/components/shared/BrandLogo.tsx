import Image from 'next/image';
import { BRAND } from '@/data/brand';
import { cn } from '@/lib/cn';

export const BRAND_LOGO_PATH =
  '/assets/aistudio/No.1_India_Tour___Travels_Logo_21e9cae7.png';

interface BrandLogoProps {
  inverted?: boolean;
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  inverted = false,
  showTagline = false,
  className,
}: BrandLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 sm:gap-3 shrink-0', className)}>
      <span
        aria-hidden="true"
        className={cn(
          'relative shrink-0 overflow-hidden rounded-full bg-white',
          inverted
            ? 'h-14 w-14 ring-2 ring-heritage-gold/45 shadow-sm'
            : showTagline
              ? 'h-12 w-12 ring-1 ring-border shadow-xs'
              : 'h-11 w-11 sm:h-12 sm:w-12 ring-1 ring-border/80 shadow-xs'
        )}
      >
        <Image
          src={BRAND_LOGO_PATH}
          alt=""
          fill
          priority
          sizes="56px"
          className="object-cover object-center scale-[1.08]"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-base sm:text-lg font-bold tracking-tight whitespace-nowrap',
            inverted ? 'text-white' : 'text-navy'
          )}
        >
          {BRAND.name}
        </span>
        {showTagline && (
          <span
            className={cn(
              'text-[10px] tracking-[0.06em] uppercase mt-1 whitespace-nowrap font-medium',
              inverted ? 'text-heritage-gold' : 'text-muted-foreground'
            )}
          >
            {BRAND.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
