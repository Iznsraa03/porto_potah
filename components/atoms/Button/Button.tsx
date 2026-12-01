import React from 'react';

type ButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
};

const base =
  'inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98]';

const variants = {
  primary: 'bg-accent-strong text-white hover:bg-blue-700',
  secondary:
    'border border-hairline-strong text-text-primary hover:border-zinc-500 hover:bg-surface-raised',
};

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}
