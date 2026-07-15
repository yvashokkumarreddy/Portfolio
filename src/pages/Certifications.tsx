import PageTransition from '../components/layout/PageTransition';
import CertificationsContent from '../components/sections/CertificationsContent';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function Certifications() {
  useDocumentHead('Certifications — Software Engineer Portfolio', 'Certifications and credentials.');
  return (
    <PageTransition>
      <CertificationsContent />
    </PageTransition>
  );
}
