import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/40 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:opacity-95 shadow-sm',
        accent: 'bg-accent text-white hover:opacity-95 shadow-sm',
        outline: 'border border-border bg-card text-foreground hover:bg-surface-inset',
        secondary: 'border border-border bg-surface-inset text-foreground hover:opacity-90',
        ghost: 'text-foreground hover:bg-surface-inset',
        destructive: 'bg-red-600 text-white hover:bg-red-700',
      },
      size: {
        default: 'px-4 py-2',
        sm: 'px-3 py-1.5 text-[14px]',
        lg: 'px-5 py-2.5 text-base',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  ),
);
Button.displayName = 'Button';
