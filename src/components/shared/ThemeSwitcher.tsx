'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/use-theme';
import { cn } from '@/lib/cn';

interface ThemeSwitcherProps {
  className?: string;
}

export function ThemeSwitcher({ className }: ThemeSwitcherProps) {
  const { theme, setTheme, mounted } = useTheme();

  return (
    <div
      role="group"
      aria-label="Color theme switcher"
      className={cn(
        'inline-flex items-center gap-1 rounded-md border border-border bg-surface p-1',
        className
      )}
    >
      <button
        type="button"
        onClick={() => setTheme('incredible-india')}
        aria-pressed={mounted ? theme === 'incredible-india' : true}
        className={cn(
          'inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-sm px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer',
          (!mounted || theme === 'incredible-india')
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:text-foreground'
        )}
      >
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Incredible India</span>
      </button>
      <button
        type="button"
        onClick={() => setTheme('royal-midnight')}
        aria-pressed={mounted ? theme === 'royal-midnight' : false}
        className={cn(
          'inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-sm px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer',
          mounted && theme === 'royal-midnight'
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:text-foreground'
        )}
      >
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Royal Midnight</span>
      </button>
    </div>
  );
}
