import * as React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'teal' | 'ochre' | 'accent' | 'outline';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const styles = {
    default: 'border-border bg-surface-inset text-foreground',
    teal: 'border-border bg-surface-inset text-teal',
    ochre: 'border-border bg-surface-inset text-ochre',
    accent: 'border-border bg-surface-inset text-accent',
    outline: 'border-border bg-transparent text-muted-foreground',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded border px-2.5 py-0.5 text-[14px] font-semibold',
        styles[variant],
        className,
      )}
      {...props}
    />
  );
}
