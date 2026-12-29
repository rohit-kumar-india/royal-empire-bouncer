import type { ReactNode, MouseEventHandler } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, type LucideIcon } from 'lucide-react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'md' | 'sm';
  /** internal route */
  to?: string;
  /** external / tel / mailto / wa.me */
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: 'button' | 'submit';
  icon?: LucideIcon | null;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

export function Button({ children, variant = 'primary', size = 'md', to, href, onClick, type = 'button', icon: Icon = ArrowRight, className = '', disabled, ariaLabel }: ButtonProps) {
  const cls = `btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {Icon && <Icon size={16} strokeWidth={1.75} aria-hidden="true" />}
    </>
  );
  if (to) return <Link to={to} className={cls} aria-label={ariaLabel}>{content}</Link>;
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a href={href} className={cls} aria-label={ariaLabel} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled} aria-label={ariaLabel}>
      {content}
    </button>
  );
}
