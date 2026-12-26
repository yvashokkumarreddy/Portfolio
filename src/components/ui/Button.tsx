import type { ReactNode, ButtonHTMLAttributes } from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: ReactNode;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  download?: string | boolean;
}

const styles = {
  primary: 'bg-amber text-base hover:bg-amber/90 shadow-[0_0_0_1px_rgba(242,184,75,0.4)]',
  secondary: 'bg-transparent border border-edge text-ink hover:border-amber hover:text-amber',
  ghost: 'bg-transparent text-muted hover:text-ink',
};

export default function Button({
  children,
  variant = 'primary',
  icon,
  className = '',
  as = 'button',
  href,
  target,
  download,
  ...props
}: ButtonProps) {
  const classes = `focus-ring inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-mono text-sm font-medium tracking-tight transition-all duration-200 active:scale-[0.97] ${styles[variant]} ${className}`;

  if (as === 'a' && href) {
    return (
      <motion.a
        href={href}
        target={target}
        download={download}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        className={classes}
        whileHover={{ y: -2 }}
        whileTap={{ y: 0 }}
      >
        {icon}
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button className={classes} whileHover={{ y: -2 }} whileTap={{ y: 0 }} {...(props as any)}>
      {icon}
      {children}
    </motion.button>
  );
}
