
import React from 'react';
import { Loader } from './Loader';

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  variant?: 'primary' | 'secondary';
}

export const ActionButton: React.FC<ActionButtonProps> = ({ children, isLoading, disabled, variant = 'primary', ...props }) => {
  const baseClasses = "w-full text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background transition-all duration-300 ease-in-out flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed";

  const variantClasses = {
    primary: 'bg-primary hover:bg-indigo-500 focus:ring-primary',
    secondary: 'bg-secondary hover:bg-emerald-500 focus:ring-secondary',
  };

  return (
    <button
      disabled={disabled || isLoading}
      className={`${baseClasses} ${variantClasses[variant]}`}
      {...props}
    >
      {isLoading ? <Loader /> : children}
    </button>
  );
};
