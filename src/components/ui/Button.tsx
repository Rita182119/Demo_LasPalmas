// src/components/ui/Button.tsx
import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  ...props 
}: ButtonProps) => {
  const baseStyles = 'font-medium tracking-wider transition-all duration-300 relative overflow-hidden';
  
  const variants = {
    primary: 'bg-modern-vino text-white hover:bg-modern-vino-oscuro hover:shadow-vino',
    secondary: 'bg-modern-humo text-white hover:bg-modern-negro hover:shadow-modern',
    outline: 'border-2 border-modern-vino text-modern-vino hover:bg-modern-vino hover:text-white',
    ghost: 'text-modern-vino hover:bg-modern-vino/10',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };
  
  const width = fullWidth ? 'w-full' : '';
  
  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${width} ${className}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <span className="absolute inset-0 bg-gradient-vino opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
      )}
    </button>
  );
};