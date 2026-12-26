import PageTransition from '../components/layout/PageTransition';
import CertificationsContent from '../components/sections/CertificationsContent';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function Certifications() {
  useDocumentHead('Certifications | Ashok Kumar Reddy', 'Verified professional development certifications.');
  return (
    <PageTransition>
      <CertificationsContent />
    </PageTransition>
  );
}

