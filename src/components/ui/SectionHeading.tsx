import { motion } from 'framer-motion';

interface SectionHeadingProps {
  endpoint: string; // e.g. "GET /about"
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({ endpoint, title, description, align = 'left' }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${align === 'center' ? 'text-center mx-auto' : ''} max-w-2xl`}
    >
      <span className="eyebrow">
        <span className="h-1.5 w-1.5 rounded-full bg-mint" />
        {endpoint}
      </span>
      <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">{title}</h2>
      {description && <p className="mt-3 text-muted leading-relaxed">{description}</p>}
    </motion.div>
  );
}
