import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnabled(isFinePointer && !reduceMotion);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: MouseEvent) => {
      if (ref.current) {
        ref.current.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
      }
      const target = e.target as HTMLElement;
      setHovering(!!target.closest('a, button, input, textarea, [role="button"]'));
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      className="custom-cursor"
      style={{ width: hovering ? 32 : 20, height: hovering ? 32 : 20, top: -16, left: -16 }}
    />
  );
}
