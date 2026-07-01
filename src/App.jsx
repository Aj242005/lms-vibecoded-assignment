import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ClerkProvider, useUser } from '@clerk/clerk-react';
import Header from './components/Header';
import Home from './pages/Home';
import CoursePage from './pages/CoursePage';
import Dashboard from './pages/Dashboard';
import VideoPlayerEnhanced from './components/VideoPlayerEnhanced';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import ProtectedRoute from './components/ProtectedRoute';
import { useState, useEffect } from 'react';
import { coursesData } from './data/courses';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';

const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

function AppContent() {
  const { user, isLoaded } = useUser();
  const [showWelcome, setShowWelcome] = useState(false);

  const getUserKey = () => user?.id || 'guest';

  const [enrolledCourses, setEnrolledCourses] = useState(() => {
    if (!isLoaded) return [];
    const userKey = getUserKey();
    const saved = localStorage.getItem(`enrolledCourses_${userKey}`);
    return saved ? JSON.parse(saved) : [];
  });

  const [courseProgress, setCourseProgress] = useState(() => {
    if (!isLoaded) return {};
    const userKey = getUserKey();
    const saved = localStorage.getItem(`courseProgress_${userKey}`);
    return saved ? JSON.parse(saved) : {};
  });

  // Check for first sign-in and show welcome animation
  useEffect(() => {
    if (isLoaded && user) {
      const userKey = getUserKey();
      const hasSeenWelcome = localStorage.getItem(`welcomeSeen_${userKey}`);

      if (!hasSeenWelcome) {
        setShowWelcome(true);
        localStorage.setItem(`welcomeSeen_${userKey}`, 'true');

        // Hide welcome after 3 seconds
        setTimeout(() => {
          setShowWelcome(false);
        }, 3000);
      }
    }
  }, [isLoaded, user]);

  // Update localStorage when user changes
  useEffect(() => {
    if (isLoaded && user) {
      const userKey = getUserKey();
      const savedEnrolled = localStorage.getItem(`enrolledCourses_${userKey}`);
      const savedProgress = localStorage.getItem(`courseProgress_${userKey}`);

      if (savedEnrolled) {
        setEnrolledCourses(JSON.parse(savedEnrolled));
      } else {
        setEnrolledCourses([]);
      }

      if (savedProgress) {
        setCourseProgress(JSON.parse(savedProgress));
      } else {
        setCourseProgress({});
      }
    }
  }, [isLoaded, user]);

  const enrollInCourse = (courseId) => {
    if (!enrolledCourses.includes(courseId)) {
      const newEnrolled = [...enrolledCourses, courseId];
      setEnrolledCourses(newEnrolled);
      const userKey = getUserKey();
      localStorage.setItem(`enrolledCourses_${userKey}`, JSON.stringify(newEnrolled));

      const course = coursesData.find(c => c.id === courseId);
      if (course) {
        const initialProgress = {
          completedLessons: [],
          totalLessons: course.curriculum.reduce((acc, section) => acc + section.lessons.length, 0),
          lastWatched: null,
          progress: 0
        };
        const newProgress = { ...courseProgress, [courseId]: initialProgress };
        setCourseProgress(newProgress);
        localStorage.setItem(`courseProgress_${userKey}`, JSON.stringify(newProgress));
      }
    }
  };

  const updateProgress = (courseId, lessonId) => {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;

    const currentProgress = courseProgress[courseId] || {
      completedLessons: [],
      totalLessons: course.curriculum.reduce((acc, section) => acc + section.lessons.length, 0),
      lastWatched: null,
      progress: 0
    };

    if (!currentProgress.completedLessons.includes(lessonId)) {
      const completedLessons = [...currentProgress.completedLessons, lessonId];
      const progress = (completedLessons.length / currentProgress.totalLessons) * 100;

      const newProgress = {
        ...courseProgress,
        [courseId]: {
          ...currentProgress,
          completedLessons,
          lastWatched: lessonId,
          progress: Math.round(progress)
        }
      };

      setCourseProgress(newProgress);
      const userKey = getUserKey();
      localStorage.setItem(`courseProgress_${userKey}`, JSON.stringify(newProgress));
    }
  };

  return (
    <>
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            className="welcome-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'linear-gradient(135deg, #A78BFA 0%, #E879F9 100%)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, type: 'spring' }}
              style={{
                fontSize: '80px',
              }}
            >
              🎉
            </motion.div>
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              style={{
                color: 'white',
                fontSize: '48px',
                fontWeight: 'bold',
                margin: 0,
              }}
            >
              Welcome to Exceptionals!
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{
                color: 'white',
                fontSize: '20px',
                opacity: 0.9,
                margin: 0,
              }}
            >
              Hi {user?.firstName || 'there'}! Let's start your learning journey
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="app">
        <Header enrolledCount={enrolledCourses.length} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sign-in/*" element={<SignIn />} />
          <Route path="/sign-up/*" element={<SignUp />} />
          <Route
            path="/course/:id"
            element={
              <CoursePage
                enrollInCourse={enrollInCourse}
                isEnrolled={(id) => enrolledCourses.includes(id)}
                courseProgress={courseProgress}
              />
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard
                  enrolledCourses={enrolledCourses}
                  courseProgress={courseProgress}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/learn/:courseId/:lessonId"
            element={
              <ProtectedRoute>
                <VideoPlayerEnhanced
                  updateProgress={updateProgress}
                  courseProgress={courseProgress}
                />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </>
  );
}

function App() {
  if (!CLERK_PUBLISHABLE_KEY) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>Missing Clerk Publishable Key</h2>
        <p>Please add your VITE_CLERK_PUBLISHABLE_KEY to .env.local file</p>
      </div>
    );
  }

  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
      <ThemeProvider>
        <Router>
          <AppContent />
        </Router>
      </ThemeProvider>
    </ClerkProvider>
  );
}

export default App;
