import { type HTMLAttributes, forwardRef } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'bordered';
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className = '', variant = 'default', children, ...props }, ref) => {
    const variants = {
      default: 'bg-[var(--color-card)] shadow-lg hover:shadow-xl',
      bordered: 'bg-[var(--color-card)] border border-[var(--color-border)] shadow-md hover:shadow-lg hover:border-[var(--color-accent)]/30',
    };

    return (
      <div
        ref={ref}
        className={`rounded-2xl p-6 transition-all duration-200 ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';