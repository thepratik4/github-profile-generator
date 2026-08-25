import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'purple' | 'accent';
  className?: string;
  id?: string;
}

export function Badge({ children, variant = 'default', className = '', id }: BadgeProps) {
  const base = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors';
  
  const variants = {
    default: 'bg-zinc-800 text-zinc-200 border border-zinc-700',
    secondary: 'bg-zinc-900/60 text-zinc-400 border border-zinc-800',
    outline: 'border border-zinc-700 text-zinc-300 bg-transparent',
    success: 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/60',
    warning: 'bg-amber-950/60 text-amber-300 border border-amber-800/60',
    purple: 'bg-purple-950/60 text-purple-300 border border-purple-800/60',
    accent: 'bg-blue-950/60 text-blue-300 border border-blue-800/60',
  };

  return (
    <span id={id} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
