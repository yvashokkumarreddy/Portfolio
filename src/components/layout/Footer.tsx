import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { personal, socials } from '../../data/content';

const iconMap = { github: GithubIcon, linkedin: LinkedinIcon, mail: Mail, twitter: Mail };

export default function Footer() {
  return (
    <footer className="border-t border-edge">
      <div className="container-x py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-mono text-xs text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-mint animate-pulse" />
          200 OK &middot; {personal.availability}
        </div>

        <div className="flex items-center gap-4">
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

        <p className="font-mono text-xs text-muted">
          &copy; {new Date().getFullYear()} {personal.name.includes('PLACEHOLDER') ? 'Your Name' : personal.name}
        </p>
      </div>
    </footer>
  );
}
