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

const sectionVariants = cva('w-full border-b border-border/60 last:border-b-0', {
  variants: {
    spacing: {
      compact: 'py-10 sm:py-12',
      default: 'py-14 sm:py-20',
      spacious: 'py-20 sm:py-28',
    },
    surface: {
      canvas: 'bg-background text-foreground',
      subtle: 'bg-surface text-foreground',
      primary: 'bg-primary text-primary-foreground',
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
