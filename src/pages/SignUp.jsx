import { SignUp as ClerkSignUp } from '@clerk/clerk-react';
import { motion } from 'framer-motion';
import { BookOpen, Zap, Target, Users } from 'lucide-react';
import './Auth.css';

function SignUp() {
  const benefits = [
    {
      icon: <Zap size={32} />,
      title: 'Learn at Your Pace',
      description: 'Flexible learning schedules that fit your lifestyle',
    },
    {
      icon: <Target size={32} />,
      title: 'Personalized Path',
      description: 'Customized learning experience based on your goals',
    },
    {
      icon: <Users size={32} />,
      title: 'Join Community',
      description: 'Connect with learners and experts worldwide',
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
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              >
                <BookOpen size={48} />
              </motion.div>
              <h1>Exceptionals</h1>
            </div>

            <div className="auth-header">
              <h2>Start Your Journey</h2>
              <p>Join thousands of learners achieving their goals</p>
            </div>

            <div className="features-list">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="feature-item"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                >
                  <div className="feature-icon">{benefit.icon}</div>
                  <div className="feature-text">
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="stats-showcase"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <div className="stat-item">
                <motion.div
                  className="stat-value"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                >
                  50K+
                </motion.div>
                <div className="stat-label">Active Students</div>
              </div>
              <div className="stat-item">
                <motion.div
                  className="stat-value"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.1 }}
                >
                  200+
                </motion.div>
                <div className="stat-label">Expert Courses</div>
              </div>
              <div className="stat-item">
                <motion.div
                  className="stat-value"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                >
                  95%
                </motion.div>
                <div className="stat-label">Success Rate</div>
              </div>
            </motion.div>

            <motion.div
              className="decorative-shapes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
            >
              <motion.div
                className="shape shape-3"
                animate={{
                  x: [0, 30, 0],
                  y: [0, -30, 0],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              <motion.div
                className="shape shape-4"
                animate={{
                  x: [0, -20, 0],
                  y: [0, 20, 0],
                }}
                transition={{
                  duration: 9,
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
              <ClerkSignUp
                appearance={{
                  elements: {
                    rootBox: 'clerk-root',
                    card: 'clerk-card',
                  },
                }}
                routing="path"
                path="/sign-up"
                signInUrl="/sign-in"
              />
            </motion.div>

            <motion.div
              className="auth-footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <p>
                Already have an account?{' '}
                <a href="/sign-in" className="auth-link">
                  Sign in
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

export default SignUp;
