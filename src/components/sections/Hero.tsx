import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { personal, socials } from '../../data/content';
import { useTypewriter } from '../../hooks/useTypewriter';
import Button from '../ui/Button';

import ParticleField from './ParticleField';

const ROLES = ['Full Stack Developer', 'MERN Stack Developer', 'Backend Developer', 'Software Engineer'];

export default function Hero() {
  const typed = useTypewriter(ROLES, 70, 1500);
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-grid bg-grid pt-16">
      <ParticleField />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base" />

      <div className="container-x relative grid items-center gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-mint/40 bg-mint/10 px-3 py-1.5 font-mono text-xs text-mint"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            {personal.availability}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mb-2 font-mono text-sm text-muted"
          >
            Hi, I'm{' '}
            <span className="text-ink font-semibold">{personal.name}</span>{' '}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[3.25rem] xl:text-6xl"
          >
            <span className="bg-gradient-to-r from-amber to-mint bg-clip-text text-transparent">Full Stack Developer with a Passion for Backend Engineering.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            // className="mt-5 h-6 font-mono text-sm text-muted text-ink sm:text-base"
            className="mt-2 font-display text-lg font-semibold leading-tight tracking-tight text-ink sm:text-xl"
          >
            &gt; {typed}
            <span className="animate-blink">_</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-3 max-w-xl text-sm text-muted leading-relaxed sm:text-base"
          >
            {personal.tagline}
          </motion.p>
          <p className="mt-3 max-w-xl font-mono text-xs text-muted sm:text-sm">Node.js · Express.js · REST APIs · PostgreSQL · MongoDB · React.js</p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <Button as="a" href="/projects" variant="primary" icon={<ArrowRight size={16} />}>View Projects</Button>
            <Button as="a" href={`/${personal.resumeFileName}`} download={personal.resumeFileName} variant="secondary" icon={<Download size={16} />}>Download Resume</Button>
            <Button as="a" href="/contact" variant="ghost">Contact Me</Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 flex items-center gap-5"
          >
            {socials.slice(0, 2).map((s) => {
              const Icon = s.icon === 'github' ? GithubIcon : LinkedinIcon;
              return (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring text-muted hover:text-amber transition-colors"
                  aria-label={s.label}
                >
                  <Icon width={20} height={20} />
                </a>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="relative aspect-[4/5] w-full max-h-[74vh] rounded-3xl border border-edge bg-surface/60 p-2 backdrop-blur-sm mx-auto">
            {!avatarFailed ? (
              <img
                src="/avatar.jpg"
                alt={`Portrait of ${personal.name}`}
                width="640"
                height="640"
                fetchPriority="high"
                onError={() => setAvatarFailed(true)}
                className="h-full w-full rounded-2xl object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-2xl border border-dashed border-edge bg-base/40 text-center">
                <div className="p-6">
                  <div className="mx-auto mb-3 h-24 w-24 rounded-full border border-amber/40 bg-amber/10" />
                  <p className="font-mono text-xs text-muted">Profile image unavailable</p>
                </div>
              </div>
            )}
          </div>

          <div className="absolute -bottom-4 -left-4 card-surface px-4 py-3 font-mono text-xs shadow-xl">
            <p className="text-muted">FOCUS</p>
            <p className="text-mint text-base font-semibold">Reliable software</p>
          </div>
          <div className="absolute -top-4 -right-4 card-surface px-4 py-3 font-mono text-xs shadow-xl">
            <p className="text-muted text-1xl">STATUS</p>
            <p className="text-green-400 text-base font-semibold">200 OK</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

