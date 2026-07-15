import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { faqs } from '../../data/content';

export default function FAQContent() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="section-pad">
      <div className="container-x max-w-3xl">
        <SectionHeading endpoint="GET /faq" title="Frequently asked questions" />
        <div className="divide-y divide-edge border-t border-b border-edge">
          {faqs.map((f, i) => {
            const open = openIndex === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="focus-ring flex w-full items-center justify-between py-5 text-left"
                  aria-expanded={open}
                >
                  <span className="font-display font-medium text-ink">{f.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-amber shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-muted leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
