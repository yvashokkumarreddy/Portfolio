import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Badge from '../ui/Badge';
import { experience } from '../../data/content';

export default function ExperienceContent() {
  return (
    <div className="section-pad">
      <div className="container-x">
        <SectionHeading
          endpoint="GET /experience"
          title="Where I've worked"
          description="13 months of internship experience across full-stack development and backend engineering."
        />

        <div className="space-y-8">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-surface p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">{exp.role}</h3>
                  <p className="text-amber font-medium">{exp.company}</p>
                </div>
                <span className="font-mono text-xs text-muted border border-edge rounded-full px-3 py-1">
                  {exp.period}
                </span>
              </div>

              <p className="text-muted mb-5 leading-relaxed">{exp.summary}</p>

              <ul className="space-y-2 mb-6">
                {exp.responsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-2 text-sm text-ink/90">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-mint" />
                    {r}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
