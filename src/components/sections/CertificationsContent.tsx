import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import PlaceholderFlag from '../ui/PlaceholderFlag';
import { certifications } from '../../data/content';

export default function CertificationsContent() {
  return (
    <div className="section-pad">
      <div className="container-x">
        <SectionHeading endpoint="GET /certifications" title="Certifications" />

        <div className="grid gap-6 sm:grid-cols-2">
          {certifications.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="card-surface p-6 flex gap-4"
            >
              <Award size={24} className="text-amber shrink-0 mt-1" />
              <div>
                <h3 className="font-display text-base font-semibold text-ink mb-1">{c.title}</h3>
                <p className="text-sm text-muted mb-1">
                  {c.issuer} <PlaceholderFlag text={c.issuer} />
                </p>
                <p className="font-mono text-xs text-muted mb-2">
                  {c.date} <PlaceholderFlag text={c.date} />
                </p>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-mint">
                  Verify credential <ExternalLink size={12} />
                  <PlaceholderFlag text={c.credentialUrl} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
