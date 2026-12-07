import * as React from 'react';
import { cn } from '@/lib/cn';

const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      'block text-xs font-semibold tracking-wide text-foreground mb-1.5',
      className
    )}
    {...props}
  />
));
Label.displayName = 'Label';

const baseControlClasses =
  'w-full rounded-md border border-input bg-surface-elevated px-3.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring focus-visible:border-ring disabled:cursor-not-allowed disabled:opacity-50';

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = 'text', ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(baseControlClasses, 'h-10', className)}
    {...props}
  />
));
Input.displayName = 'Input';

const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(baseControlClasses, 'h-10 pr-8', className)}
    {...props}
  >
    {children}
  </select>
));
Select.displayName = 'Select';

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(baseControlClasses, 'min-h-24 py-2.5 resize-y', className)}
    {...props}
  />
));
Textarea.displayName = 'Textarea';

export { Input, Select, Textarea, Label };
