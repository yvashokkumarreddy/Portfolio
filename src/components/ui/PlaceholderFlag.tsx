import { AlertTriangle } from 'lucide-react';

// Renders a small inline warning wherever content.ts contains a PLACEHOLDER value,
// so it's impossible to accidentally ship unfilled data.
export default function PlaceholderFlag({ text }: { text: string }) {
  if (!text.includes('PLACEHOLDER')) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-amber/40 bg-amber/10 px-2 py-0.5 font-mono text-[10px] text-amber">
      <AlertTriangle size={11} /> fill this in
    </span>
  );
}

export function isPlaceholder(text?: string) {
  return !!text && text.includes('PLACEHOLDER');
}
