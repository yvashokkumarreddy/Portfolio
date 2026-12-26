import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Sparkles } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { summary, education, experience, personal } from '../../data/content';

export default function AboutContent() {
  const timeline = [
    ...education.map((e) => ({
      type: 'education' as const,
      title: e.degree,
      org: e.institution,
      period: e.period,
      detail: e.detail,
    })),
    ...experience.map((e) => ({
      type: 'experience' as const,
      title: e.role,
      org: e.company,
      period: e.period,
      detail: e.summary,
    })),
  ].sort((a, b) => {
    const endYear = (period: string) => /Present/.test(period) ? 9999 : Number(period.match(/\d{4}(?!.*\d{4})/)?.[0] ?? 0);
    return endYear(b.period) - endYear(a.period);
  });

  return (
    <div className="section-pad">
      <div className="container-x">
        <SectionHeading endpoint="GET /about" title="A little about how I work" description={summary.short} />

        <div className="grid gap-6 sm:grid-cols-2 mb-16">
          {summary.strengths.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="card-surface p-5"
            >
              <Sparkles size={16} className="text-amber mb-3" />
              <h3 className="font-display text-base font-semibold text-ink mb-1">{s.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{s.detail}</p>
            </motion.div>
          ))}
        </div>

        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-mint mb-6">Career &amp; Education Timeline</h3>
        <div className="relative border-l border-edge pl-8 space-y-10">
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="relative"
            >
              <span className="absolute -left-[41px] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-edge bg-surface text-amber">
                {item.type === 'education' ? <GraduationCap size={13} /> : <Briefcase size={13} />}
              </span>
              <p className="font-mono text-xs text-muted mb-1">
                {item.period}
              </p>
              <h4 className="font-display text-lg font-semibold text-ink">{item.title}</h4>
              <p className="text-sm text-amber mb-1">
                {item.org}
              </p>
              <p className="text-sm text-muted leading-relaxed max-w-2xl">{item.detail}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          <div className="card-surface p-6">
            <h4 className="font-mono text-xs uppercase tracking-widest text-mint mb-2">Location</h4>
            <p className="text-ink">
              {personal.location}
            </p>
            <p className="mt-2 text-sm text-muted">{personal.relocation}</p>
          </div>
          <div className="card-surface p-6">
            <h4 className="font-mono text-xs uppercase tracking-widest text-mint mb-2">Interests</h4>
            <p className="text-ink">
              I enjoy exploring new technologies, building real-world applications, solving problems, and continuously improving my development skills.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
