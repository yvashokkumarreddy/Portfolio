import PageTransition from '../components/layout/PageTransition';
import ContactContent from '../components/sections/ContactContent';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function Contact() {
  useDocumentHead('Contact | Ashok Kumar Reddy', 'Contact Ashok Kumar Reddy about Full Stack Developer and Software Engineer opportunities.');
  return (
    <PageTransition>
      <h1 className="sr-only">Contact Ashok Kumar Reddy</h1>
      <ContactContent />
    </PageTransition>
  );
}

