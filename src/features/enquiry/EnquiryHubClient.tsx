'use client';

import * as React from 'react';
import { Compass, MessageSquareText } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Card } from '@/components/ui/card';
import { CustomTourPlanner } from '@/features/enquiry/CustomTourPlanner';
import { EnquiryForm } from '@/features/enquiry/EnquiryForm';

interface EnquiryHubClientProps {
  initialMode?: 'general' | 'custom';
}

export function EnquiryHubClient({
  initialMode = 'general',
}: EnquiryHubClientProps) {
  const [mode, setMode] = React.useState<'general' | 'custom'>(initialMode);
  const generalTabRef = React.useRef<HTMLButtonElement | null>(null);
  const customTabRef = React.useRef<HTMLButtonElement | null>(null);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      if (mode === 'general') {
        setMode('custom');
        customTabRef.current?.focus();
      } else {
        setMode('general');
        generalTabRef.current?.focus();
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Mode Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Choose enquiry format"
        className="grid grid-cols-2 gap-1.5 sm:gap-2 rounded-lg border border-border bg-surface p-1.5"
      >
        <button
          ref={generalTabRef}
          id="tab-general"
          type="button"
          role="tab"
          tabIndex={mode === 'general' ? 0 : -1}
          aria-selected={mode === 'general'}
          aria-controls="panel-general"
          onClick={() => setMode('general')}
          onKeyDown={handleTabKeyDown}
          className={cn(
            'inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-md px-2 sm:px-3 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer min-w-0',
            mode === 'general'
              ? 'bg-primary text-primary-foreground shadow-xs'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <MessageSquareText className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate sm:hidden">Enquiry</span>
          <span className="hidden sm:inline">General Enquiry</span>
        </button>

        <button
          ref={customTabRef}
          id="tab-custom"
          type="button"
          role="tab"
          tabIndex={mode === 'custom' ? 0 : -1}
          aria-selected={mode === 'custom'}
          aria-controls="panel-custom"
          onClick={() => setMode('custom')}
          onKeyDown={handleTabKeyDown}
          className={cn(
            'inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-md px-2 sm:px-3 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer min-w-0',
            mode === 'custom'
              ? 'bg-primary text-primary-foreground shadow-xs'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate sm:hidden">Custom Planner</span>
          <span className="hidden sm:inline">4-Step Custom Planner</span>
        </button>
      </div>

      <div
        role="tabpanel"
        id={mode === 'general' ? 'panel-general' : 'panel-custom'}
        aria-labelledby={mode === 'general' ? 'tab-general' : 'tab-custom'}
      >
        {mode === 'general' ? (
          <Card variant="elevated" padding="lg">
            <EnquiryForm />
          </Card>
        ) : (
          <CustomTourPlanner />
        )}
      </div>
    </div>
  );
}
