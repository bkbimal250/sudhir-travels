import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-md text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 cursor-pointer [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-foreground shadow-xs hover:bg-primary-hover active:bg-primary-hover',
        accent:
          'bg-heritage-gold text-navy font-semibold shadow-xs hover:bg-heritage-saffron hover:text-navy',
        heritage:
          'bg-heritage-terracotta text-heritage-ivory font-semibold shadow-xs hover:bg-heritage-terracotta/90',
        whatsapp:
          'bg-whatsapp text-whatsapp-foreground font-semibold shadow-xs hover:bg-whatsapp-hover active:bg-whatsapp-hover',
        secondary:
          'bg-navy text-navy-foreground shadow-xs hover:bg-navy/90',
        outline:
          'border border-border-strong bg-card text-foreground hover:bg-surface hover:border-primary/45',
        subtle:
          'bg-surface text-foreground hover:bg-border/60',
        ghost:
          'bg-transparent text-foreground hover:bg-surface',
        link:
          'bg-transparent text-primary underline-offset-4 hover:text-primary-hover hover:underline p-0 h-auto',
      },
      size: {
        sm: 'h-9 px-3.5 py-2 text-xs',
        md: 'h-10 px-5 py-2.5 text-sm',
        lg: 'h-12 px-6 py-3 text-sm font-semibold',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
