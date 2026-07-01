import { useUser, SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react';
import { motion, AnimatePresence } from 'framer-motion';
import './ProtectedRoute.css';

function ProtectedRoute({ children }) {
  const { isLoaded, isSignedIn } = useUser();

  if (!isLoaded) {
    return (
      <div className="loading-container">
        <motion.div
          className="loading-spinner"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          <div className="spinner" />
        </motion.div>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <SignedIn>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </AnimatePresence>
  );
}

export default ProtectedRoute;
