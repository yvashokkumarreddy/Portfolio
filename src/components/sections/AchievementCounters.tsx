import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const STATS = [
  { label: 'REST API Endpoints Built', value: 250, suffix: '+' },
  { label: 'Projects Shipped', value: 3, suffix: '' },
  { label: 'Months Hands-On Internship', value: 6, suffix: '' },
  { label: 'Core Technologies', value: 12, suffix: '+' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }
    let start = 0;
    const duration = 900;
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      start = Math.floor(progress * value);
      setDisplay(start);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function AchievementCounters() {
  return (
    <div className="border-y border-edge bg-surface/30">
      <div className="container-x grid grid-cols-2 gap-8 py-14 sm:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="text-center"
          >
            <p className="font-display text-3xl sm:text-4xl font-semibold text-amber">
              <Counter value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-muted">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
