import SectionHeading from '../ui/SectionHeading';
import { certifications } from '../../data/content';
export default function CertificationsContent() {
  return <div className="section-pad"><div className="container-x"><SectionHeading endpoint="GET /certifications" title="Certifications" description="Professional learning and credentials." />{certifications.length ? <div className="grid gap-6 sm:grid-cols-2">{certifications.map((cert) => <article key={cert.title} className="card-surface p-6"><h2 className="font-display text-base font-semibold text-ink">{cert.title}</h2><p className="mt-1 text-sm text-muted">{cert.issuer}</p></article>)}</div> : <p className="card-surface p-6 text-sm text-muted">No certification details are published because issuer, date, and credential details could not be verified from the available materials.</p>}</div></div>;
}
