import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';

const headingVariants = cva('tracking-tight text-foreground', {
  variants: {
    variant: {
      display:
        'text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.02em]',
      h1: 'text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.14] tracking-[-0.02em]',
      h2: 'text-2xl sm:text-3xl font-bold leading-[1.2] tracking-[-0.015em]',
      h3: 'text-xl sm:text-2xl font-semibold leading-[1.28]',
      h4: 'font-sans text-base sm:text-lg font-semibold leading-[1.35] tracking-normal',
      eyebrow:
        'font-sans text-xs font-semibold tracking-[0.08em] uppercase',
    },
    tone: {
      explorer: 'font-sans',
      heritage: 'font-display',
    },
  },
  compoundVariants: [
    {
      variant: 'eyebrow',
      tone: 'explorer',
      className: 'text-primary',
    },
    {
      variant: 'eyebrow',
      tone: 'heritage',
      className: 'font-sans text-heritage-terracotta',
    },
  ],
  defaultVariants: {
    variant: 'h2',
    tone: 'explorer',
  },
});

export interface HeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof headingVariants> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
}

export function Heading({
  as,
  variant = 'h2',
  tone = 'explorer',
  className,
  children,
  ...props
}: HeadingProps) {
  const defaultTag =
    variant === 'display' || variant === 'h1'
      ? 'h1'
      : variant === 'h2'
        ? 'h2'
        : variant === 'h3'
          ? 'h3'
          : variant === 'h4'
            ? 'h4'
            : 'p';

  const Component = as ?? defaultTag;

  return (
    <Component className={cn(headingVariants({ variant, tone }), className)} {...props}>
      {children}
    </Component>
  );
}
