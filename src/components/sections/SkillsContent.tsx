import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { skills } from '../../data/content';

export default function SkillsContent() {
  return (
    <div className="section-pad">
      <div className="container-x">
        <SectionHeading
          endpoint="GET /skills"
          title="Technical toolkit"
          description="Grouped by layer of the stack — from the interface down to the database."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {skills.map((cat, ci) => (
            <div key={cat.category} className="card-surface p-6">
              <h3 className="font-display text-lg font-semibold text-ink mb-5">{cat.category}</h3>
              <div className="space-y-4">
                {cat.items.map((item, i) => (
                  <div key={item.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="font-mono text-sm text-ink">{item.name}</span>
                      <span className="font-mono text-xs text-muted">{item.level}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-edge/60 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: ci * 0.05 + i * 0.05, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-amber to-mint"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
