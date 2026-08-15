import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, CheckCircle2, XCircle, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import PlaceholderFlag from '../ui/PlaceholderFlag';
import { personal, socials } from '../../data/content';
import type { ContactFormData, SubmitStatus } from '../../types';
import emailjs from '@emailjs/browser';

const iconMap = { github: GithubIcon, linkedin: LinkedinIcon, mail: Mail, twitter: Mail };

export default function ContactContent() {
  const [form, setForm] = useState<ContactFormData>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const validate = () => {
    const e: Partial<ContactFormData> = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email.';
    if (form.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };



const handleSubmit = async (evt: React.FormEvent) => {
  evt.preventDefault();

  if (!validate()) return;

  setStatus('submitting');

  try {
    await emailjs.send(
      'service_vs6qqc5',
      'template_yc1j1k1',
      {
        name: form.name,
        email: form.email,
        message: form.message,
      },
      'vYpeETy8Sf4tD_5bx'
    );

    setStatus('success');
    setForm({
      name: '',
      email: '',
      message: '',
    });
  } catch (error) {
    console.error('Email sending failed:', error);
    setStatus('error');
  }
};

  return (
    <div className="section-pad">
      <div className="container-x">
        <SectionHeading
          endpoint="POST /contact"
          title="Let's talk"
          description="Have a role in mind or want to talk about something I've built? Send a message."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <div className="card-surface p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-mint mb-4">Contact details</h3>
              <div className="space-y-3 text-sm">
                <p className="flex items-center gap-2 text-ink">
                  <Mail size={15} className="text-amber" /> {personal.email} <PlaceholderFlag text={personal.email} />
                </p>
                <p className="flex items-center gap-2 text-ink">
                  <MapPin size={15} className="text-amber" /> {personal.location}{' '}
                  <PlaceholderFlag text={personal.location} />
                </p>
              </div>
              <div className="mt-5 flex gap-4">
                {socials.map((s) => {
                  const Icon = iconMap[s.icon];
                  return (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="focus-ring text-muted hover:text-amber transition-colors"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>
            <div className="card-surface p-6">
              <p className="flex items-center gap-2 font-mono text-xs text-mint">
                <span className="h-1.5 w-1.5 rounded-full bg-mint animate-pulse" /> {personal.availability}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="card-surface p-6 sm:p-8 space-y-5">
            <div>
              <label htmlFor="name" className="block font-mono text-xs text-muted mb-1.5">
                Name
              </label>
              <input
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="focus-ring w-full rounded-lg border border-edge bg-base/50 px-3 py-2.5 text-sm text-ink outline-none"
                aria-invalid={!!errors.name}
              />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block font-mono text-xs text-muted mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="focus-ring w-full rounded-lg border border-edge bg-base/50 px-3 py-2.5 text-sm text-ink outline-none"
                aria-invalid={!!errors.email}
              />
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="message" className="block font-mono text-xs text-muted mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="focus-ring w-full rounded-lg border border-edge bg-base/50 px-3 py-2.5 text-sm text-ink outline-none resize-none"
                aria-invalid={!!errors.message}
              />
              {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
            </div>

            <Button type="submit" variant="primary" icon={<Send size={15} />} disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </Button>
          </form>
        </div>
      </div>

      <AnimatePresence>
        {status === 'success' && (
          <Toast icon={<CheckCircle2 size={16} className="text-mint" />} text="Message sent — thanks for reaching out!" onDone={() => setStatus('idle')} />
        )}
        {status === 'error' && (
          <Toast icon={<XCircle size={16} className="text-red-500" />} text="Something went wrong. Please try again." onDone={() => setStatus('idle')} />
        )}
      </AnimatePresence>
    </div>
  );
}

function Toast({ icon, text, onDone }: { icon: React.ReactNode; text: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3500);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-edge bg-surface px-5 py-3 font-mono text-sm text-ink shadow-xl"
    >
      {icon} {text}
    </motion.div>
  );
}
