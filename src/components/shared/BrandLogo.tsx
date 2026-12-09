import { BRAND } from '@/data/brand';
import { cn } from '@/lib/cn';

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
    <span className={cn('inline-flex items-center gap-2.5 shrink-0', className)}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          rx="6"
          className={cn(
            'transition-colors duration-200',
            inverted
              ? 'stroke-heritage-gold/45 fill-white/10'
              : 'stroke-primary/35 fill-primary/10'
          )}
          strokeWidth="1.5"
        />
        <path
          d="M16 6.5L19.2 13.8L25.5 16L19.2 18.2L16 25.5L12.8 18.2L6.5 16L12.8 13.8L16 6.5Z"
          className={cn(
            'transition-colors duration-200',
            inverted ? 'fill-heritage-gold' : 'fill-heritage-terracotta'
          )}
        />
        <circle
          cx="16"
          cy="16"
          r="2.2"
          className={cn(
            inverted ? 'fill-navy' : 'fill-primary'
          )}
        />
      </svg>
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
