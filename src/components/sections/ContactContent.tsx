import { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import { personal, socials } from '../../data/content';
import type { ContactFormData } from '../../types';

export default function ContactContent() {
  const [form, setForm] = useState<ContactFormData>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const validate = () => {
    const next: Partial<ContactFormData> = {};
    const name = form.name.trim(); const email = form.email.trim(); const message = form.message.trim();
    if (!name) next.name = 'Please enter your name.'; else if (name.length > 100) next.name = 'Name must be 100 characters or fewer.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email address.';
    if (message.length < 10) next.message = 'Message should be at least 10 characters.'; else if (message.length > 2000) next.message = 'Message must be 2,000 characters or fewer.';
    setErrors(next); return Object.keys(next).length === 0;
  };
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`Portfolio contact from ${form.name.trim()}`);
    const body = encodeURIComponent(`Name: ${form.name.trim()}\nReply email: ${form.email.trim()}\n\n${form.message.trim()}`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };
  return <div className="section-pad"><div className="container-x">
    <SectionHeading endpoint="GET /contact" title="Let's talk" description="Have a role in mind or want to talk about something I've built? Contact me directly or prepare a message in your email app." />
    <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
      <div className="space-y-6">
        <div className="card-surface p-6"><h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-mint">Contact details</h2>
          <div className="space-y-3 text-sm"><a className="focus-ring flex items-center gap-2 text-ink" href={`mailto:${personal.email}`}><Mail size={15} className="text-amber" />{personal.email}</a><p className="flex items-center gap-2 text-ink"><MapPin size={15} className="text-amber" />{personal.location}</p></div>
          <div className="mt-5 flex gap-4">{socials.filter((s) => s.icon !== 'mail').map((s) => { const Icon = s.icon === 'github' ? GithubIcon : LinkedinIcon; return <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="focus-ring text-muted hover:text-amber"><Icon size={18} /><span className="sr-only">{s.label}</span></a>; })}</div>
        </div>
        <div className="card-surface p-6"><p className="font-mono text-xs text-mint">{personal.availability}</p></div>
      </div>
      <form onSubmit={handleSubmit} noValidate className="card-surface space-y-5 p-6 sm:p-8">
        <Field label="Name" id="name" error={errors.name}><input id="name" name="name" autoComplete="name" maxLength={101} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className="focus-ring w-full rounded-lg border border-edge bg-base/50 px-3 py-2.5 text-sm text-ink" /></Field>
        <Field label="Email" id="email" error={errors.email}><input id="email" name="email" type="email" autoComplete="email" maxLength={320} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} className="focus-ring w-full rounded-lg border border-edge bg-base/50 px-3 py-2.5 text-sm text-ink" /></Field>
        <Field label="Message" id="message" error={errors.message}><textarea id="message" name="message" rows={5} maxLength={2001} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : 'message-hint'} className="focus-ring w-full resize-y rounded-lg border border-edge bg-base/50 px-3 py-2.5 text-sm text-ink" /><p id="message-hint" className="mt-1 text-xs text-muted">10 to 2,000 characters.</p></Field>
        <Button type="submit" variant="primary" icon={<Send size={15} />}>Open Email App</Button><p className="text-xs text-muted" role="status">Nothing is sent from this website. Your email app opens with the message details.</p>
      </form>
    </div>
  </div></div>;
}
function Field({ label, id, error, children }: { label: string; id: string; error?: string; children: React.ReactNode }) { return <div><label htmlFor={id} className="mb-1.5 block font-mono text-xs text-muted">{label}</label>{children}{error && <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-500">{error}</p>}</div>; }
