import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility for merging tailwind classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Card Component
 */
export const Card = ({ children, className, id, ...props }: { children: React.ReactNode; className?: string; id?: string } & React.HTMLAttributes<HTMLDivElement>) => (
  <div id={id} className={cn("glass-panel p-6 shadow-xl", className)} {...props}>
    {children}
  </div>
);

/**
 * Badge Component
 */
export const Badge = ({ children, variant = 'low', className }: { children: React.ReactNode; variant?: 'critical' | 'high' | 'medium' | 'low'; className?: string }) => {
  const variants = {
    critical: 'threat-critical',
    high: 'threat-high',
    medium: 'threat-medium',
    low: 'threat-low',
  };
  
  return (
    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-semibold border", variants[variant], className)}>
      {children}
    </span>
  );
};

/**
 * Button Component
 */
export const Button = ({ children, onClick, className, variant = 'primary', disabled }: { children: React.ReactNode; onClick?: () => void; className?: string; variant?: 'primary' | 'outline'; disabled?: boolean }) => {
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-500 text-white',
    outline: 'border border-slate-700 hover:bg-slate-800 text-slate-300',
  };
  
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={cn("px-4 py-2 rounded-lg font-medium transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none", variants[variant], className)}
    >
      {children}
    </button>
  );
};
