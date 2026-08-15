import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { Link } from 'react-router-dom';
import { personal, socials } from '../../data/content';
import { useTypewriter } from '../../hooks/useTypewriter';
import Button from '../ui/Button';
import PlaceholderFlag from '../ui/PlaceholderFlag';

const ParticleField = lazy(() => import('./ParticleField'));

const ROLES = ['MERN Stack Developer', 'Backend Engineer', 'REST API Builder', 'React Developer'];

export default function Hero() {
  const typed = useTypewriter(ROLES, 70, 1500);
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-grid bg-grid pt-16">
      <Suspense fallback={<div>Loading...</div>}>
        <ParticleField />
      </Suspense>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base" />

      <div className="container-x relative grid items-center gap-12 py-20 lg:grid-cols-[1fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-mint/40 bg-mint/10 px-3 py-1.5 font-mono text-xs text-mint"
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
            <PlaceholderFlag text={personal.name} />
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Building reliable
            <br />
            {/* &gt; {typed} */}
            <span className="bg-gradient-to-r from-amber to-mint bg-clip-text text-transparent">
              backend systems
            </span>{' '}
            &amp; clean UIs.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            // className="mt-5 h-6 font-mono text-sm text-muted text-ink sm:text-base"
            className="font-display text-2xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-2xl lg:text-2xl"
          >
            &gt; {typed}
            <span className="animate-blink">_</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 max-w-lg text-muted leading-relaxed"
          >
            {personal.tagline} I focus on well-structured REST APIs, secure authentication, and full-stack apps
            built with the MERN stack.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link to="/projects">
              <Button variant="primary" icon={<ArrowRight size={16} />}>
                View Projects
              </Button>
            </Link>
            <Link to="/resume">
              <Button variant="secondary" icon={<Download size={16} />}>
                Download Resume
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex items-center gap-5"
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
          className="relative mx-auto w-full"
        >
          <div className="relative aspect-square w-full max-w-md lg:max-w-lg rounded-3xl border border-edge bg-surface/60 p-2 backdrop-blur-sm mx-auto">
            {!avatarFailed ? (
              <img
                src="/avatar.jpg"
                alt={personal.name.includes('PLACEHOLDER') ? 'Profile photo' : personal.name}
                onError={() => setAvatarFailed(true)}
                className=" w-full rounded-2xl object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-2xl border border-dashed border-edge bg-base/40 text-center">
                <div className="p-6">
                  <div className="mx-auto mb-3 h-24 w-24 rounded-full border border-amber/40 bg-amber/10" />
                  <p className="font-mono text-xs text-muted">Profile image placeholder</p>
                  <p className="mt-1 font-mono text-[10px] text-amber">add /public/avatar.jpg</p>
                </div>
              </div>
            )}
          </div>

          <div className="absolute -bottom-4 -left-4 card-surface px-4 py-3 font-mono text-xs shadow-xl">
            <p className="text-muted">latency</p>
            <p className="text-mint text-base font-semibold">fast responses</p>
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
