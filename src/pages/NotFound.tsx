import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import Button from '../components/ui/Button';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function NotFound() {
  useDocumentHead('404 — Page Not Found', 'The page you requested could not be found.');
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-mono text-amber text-sm mb-3"
      >
        HTTP 404
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="font-display text-4xl sm:text-5xl font-semibold text-ink mb-4"
      >
        Route not found
      </motion.h1>
      <p className="text-muted max-w-md mb-8">
        The endpoint you requested doesn't exist on this server. Let's get you back to a known route.
      </p>
      <Link to="/">
        <Button variant="primary" icon={<Home size={15} />}>
          Back to home
        </Button>
      </Link>
    </main>
  );
}
