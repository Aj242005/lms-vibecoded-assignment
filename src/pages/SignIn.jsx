import { SignIn as ClerkSignIn } from '@clerk/clerk-react';
import { motion } from 'framer-motion';
import { BookOpen, Sparkles, TrendingUp, Award } from 'lucide-react';
import './Auth.css';

function SignIn() {
  const features = [
    {
      icon: <BookOpen size={32} />,
      title: 'Expert-Led Courses',
      description: 'Learn from industry professionals with real-world experience',
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Track Your Progress',
      description: 'Monitor your learning journey with detailed analytics',
    },
    {
      icon: <Award size={32} />,
      title: 'Earn Certificates',
      description: 'Get recognized for your achievements and skills',
    },
  ];

  return (
    <div className="auth-page">
      <motion.div
        className="auth-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="auth-content">
          <motion.div
            className="auth-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="auth-brand">
              <motion.div
                className="brand-icon"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <BookOpen size={48} />
              </motion.div>
              <h1>Exceptionals</h1>
            </div>

            <div className="auth-header">
              <h2>Welcome Back!</h2>
              <p>Sign in to continue your learning journey</p>
            </div>

            <div className="features-list">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="feature-item"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                >
                  <div className="feature-icon">{feature.icon}</div>
                  <div className="feature-text">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="decorative-shapes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <motion.div
                className="shape shape-1"
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              <motion.div
                className="shape shape-2"
                animate={{
                  y: [0, 20, 0],
                  rotate: [0, -180, -360],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </motion.div>
          </motion.div>

          <motion.div
            className="auth-right"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <motion.div
              className="clerk-wrapper"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <ClerkSignIn
                appearance={{
                  elements: {
                    rootBox: 'clerk-root',
                    card: 'clerk-card',
                  },
                }}
                routing="path"
                path="/sign-in"
                signUpUrl="/sign-up"
              />
            </motion.div>

            <motion.div
              className="auth-footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <p>
                Don't have an account?{' '}
                <a href="/sign-up" className="auth-link">
                  Sign up for free
                </a>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="background-gradient"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      />
    </div>
  );
}

export default SignIn;
