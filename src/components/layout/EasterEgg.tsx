import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export default function EasterEgg() {
  const [found, setFound] = useState(false);
  const [, setBuffer] = useState<string[]>([]);

  useEffect(() => {
    console.log(
      '%cLooking under the hood? Nice. Try the Konami code: ↑ ↑ ↓ ↓ ← → ← → B A',
      'color:#F2B84B;font-family:monospace;font-size:12px;'
    );
    const onKey = (e: KeyboardEvent) => {
      setBuffer((prev) => {
        const next = [...prev, e.key].slice(-KONAMI.length);
        if (next.join(',') === KONAMI.join(',')) {
          setFound(true);
          setTimeout(() => setFound(false), 4000);
        }
        return next;
      });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <AnimatePresence>
      {found && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2 rounded-full border border-amber bg-base px-5 py-3 font-mono text-sm text-amber shadow-xl"
        >
          <Sparkles size={16} /> You found the easter egg. Nice debugging skills.
        </motion.div>
      )}
    </AnimatePresence>
  );
}
