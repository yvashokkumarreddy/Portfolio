import PageTransition from '../components/layout/PageTransition';
import ContactContent from '../components/sections/ContactContent';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function Contact() {
  useDocumentHead('Contact — Software Engineer Portfolio', 'Get in touch about software engineering opportunities.');
  return (
    <PageTransition>
      <ContactContent />
    </PageTransition>
  );
}
