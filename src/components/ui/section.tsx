import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';

const containerVariants = cva('mx-auto w-full px-4 sm:px-6 lg:px-8', {
  variants: {
    width: {
      narrow: 'max-w-4xl',
      default: 'max-w-7xl',
      wide: 'max-w-[1380px]',
    },
  },
  defaultVariants: {
    width: 'default',
  },
});

export interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {}

export function Container({
  width,
  className,
  ...props
}: ContainerProps) {
  return <div className={cn(containerVariants({ width }), className)} {...props} />;
}

const sectionVariants = cva('w-full border-b border-border last:border-b-0', {
  variants: {
    spacing: {
      compact: 'py-[var(--section-py-compact)]',
      default: 'py-[var(--section-py-default)]',
      spacious: 'py-[var(--section-py-spacious)]',
    },
    surface: {
      canvas: 'bg-background text-foreground',
      white: 'bg-card text-foreground',
      subtle: 'bg-surface text-foreground',
      heritage: 'bg-heritage-ivory text-navy',
      terracotta: 'bg-heritage-terracotta text-heritage-ivory border-heritage-terracotta',
      navy: 'bg-navy text-navy-foreground border-navy',
      primary: 'bg-primary text-primary-foreground border-primary',
    },
  },
  defaultVariants: {
    spacing: 'default',
    surface: 'canvas',
  },
});

export interface SectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {}

export function Section({
  spacing,
  surface,
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(sectionVariants({ spacing, surface }), className)}
      {...props}
    />
  );
}
