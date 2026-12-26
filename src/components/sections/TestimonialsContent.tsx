import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { testimonials } from '../../data/content';

export default function TestimonialsContent() {
  return (
    <div className="section-pad">
      <div className="container-x">
        <SectionHeading
          endpoint="GET /testimonials"
          title="What people say"
          description="Feedback from colleagues and collaborators will be added when approved quotes are available."
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="card-surface p-6"
            >
              <Quote size={20} className="text-amber mb-3" />
              <p className="text-ink/90 leading-relaxed mb-4">
                {t.quote}
              </p>
              <p className="font-mono text-xs text-muted">
                {t.author} &middot; {t.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

