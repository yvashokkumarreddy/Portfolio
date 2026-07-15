import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  tone?: 'default' | 'amber' | 'mint';
}

const tones = {
  default: 'border-edge text-muted',
  amber: 'border-amber/40 text-amber bg-amber/10',
  mint: 'border-mint/40 text-mint bg-mint/10',
};

export default function Badge({ children, tone = 'default' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-[11px] tracking-tight ${tones[tone]}`}>
      {children}
    </span>
  );
}
