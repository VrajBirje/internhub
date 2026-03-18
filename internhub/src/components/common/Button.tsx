import React from 'react';
import { Link } from 'react-router-dom';
import './Button.scss';

export type ButtonVariant = 
  | 'primary'      // Main action buttons (login, register, apply, next, complete)
  | 'outline'      // Secondary actions (previous, back, download)
  | 'ghost'        // Subtle actions (company register)
  | 'nav'          // Navigation buttons (login, register in navbar)
  | 'nav-filled'   // Filled nav button (register in navbar)
  | 'search'       // Search button
  | 'apply';       // Apply button with arrow

export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'as'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  as?: 'button' | 'a' | 'link';
  href?: string;
  to?: string;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  children,
  className = '',
  disabled,
  fullWidth = false,
  as = 'button',
  href,
  to,
  ...props
}) => {
  const baseClasses = `btn btn-${variant} btn-${size}`;
  const classes = `${baseClasses} ${fullWidth ? 'btn-full-width' : ''} ${disabled ? 'btn-disabled' : ''} ${className}`.trim();

  // React Router Link
  if (as === 'link' && to) {
    return (
      <Link to={to} className={classes} {...(props as any)}>
        {children}
      </Link>
    );
  }

  // Regular anchor tag
  if (as === 'a' && href) {
    return (
      <a href={href} className={classes} {...(props as any)}>
        {children}
      </a>
    );
  }

  // Default button
  return (
    <button
      type={props.type || 'button'}
      className={classes}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
