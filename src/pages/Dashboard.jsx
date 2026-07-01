import { useNavigate } from 'react-router-dom';
import { BookOpen, Clock, Award, TrendingUp, PlayCircle } from 'lucide-react';
import { motion, useAnimation } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useReward } from 'react-rewards';
import gsap from 'gsap';
import { coursesData } from '../data/courses';
import './Dashboard.css';

// Animated Counter Component using GSAP
function AnimatedCounter({ value, suffix = '', duration = 2 }) {
  const counterRef = useRef(null);
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    if (counterRef.current) {
      const obj = { val: currentValue };
      gsap.to(obj, {
        val: value,
        duration,
        ease: 'power2.out',
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = Math.round(obj.val) + suffix;
          }
        },
        onComplete: () => {
          setCurrentValue(value);
        }
      });
    }
  }, [value, suffix, duration]);

  return <span ref={counterRef}>0{suffix}</span>;
}

// Circular Progress Ring Component with SVG Animation
function CircularProgress({ progress, size = 120, strokeWidth = 8 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <svg width={size} height={size} className="circular-progress">
      <defs>
        <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E879F9" />
          <stop offset="100%" stopColor="#D946EF" />
        </linearGradient>
      </defs>
      <circle
        className="progress-ring-bg"
        stroke="#f5f5f5"
        fill="transparent"
        strokeWidth={strokeWidth}
        r={radius}
        cx={size / 2}
        cy={size / 2}
      />
      <motion.circle
        className="progress-ring"
        stroke="url(#progressGradient)"
        fill="transparent"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        r={radius}
        cx={size / 2}
        cy={size / 2}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
        style={{
          strokeDasharray: `${circumference} ${circumference}`,
          transform: 'rotate(-90deg)',
          transformOrigin: '50% 50%'
        }}
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dy="0.3em"
        className="progress-text"
        fill="#1a1a1a"
        fontSize="24"
        fontWeight="700"
      >
        {progress}%
      </text>
    </svg>
  );
}

function Dashboard({ enrolledCourses, courseProgress }) {
  const navigate = useNavigate();

  const enrolledCoursesData = coursesData.filter(course =>
    enrolledCourses.includes(course.id)
  );

  const overallProgress = enrolledCourses.length > 0
    ? Math.round(
        enrolledCourses.reduce((acc, courseId) => {
          return acc + (courseProgress[courseId]?.progress || 0);
        }, 0) / enrolledCourses.length
      )
    : 0;

  const totalCompletedLessons = enrolledCourses.reduce((acc, courseId) => {
    return acc + (courseProgress[courseId]?.completedLessons?.length || 0);
  }, 0);

  const getContinueLearningLesson = (course) => {
    const progress = courseProgress[course.id];
    if (!progress?.lastWatched) {
      return course.curriculum[0]?.lessons[0];
    }

    for (const section of course.curriculum) {
      for (let i = 0; i < section.lessons.length; i++) {
        if (section.lessons[i].id === progress.lastWatched) {
          if (i < section.lessons.length - 1) {
            return section.lessons[i + 1];
          }
          const currentSectionIndex = course.curriculum.findIndex(s => s.id === section.id);
          if (currentSectionIndex < course.curriculum.length - 1) {
            return course.curriculum[currentSectionIndex + 1].lessons[0];
          }
        }
      }
    }
    return course.curriculum[0]?.lessons[0];
  };

  // Achievement rewards
  const { reward: rewardQuickLearner, isAnimating: isAnimatingQuick } = useReward('quickLearner', 'confetti', {
    lifetime: 200,
    angle: 90,
    decay: 0.91,
    spread: 100,
    startVelocity: 25,
    elementCount: 80
  });

  const { reward: rewardProgressMaster, isAnimating: isAnimatingProgress } = useReward('progressMaster', 'confetti', {
    lifetime: 200,
    angle: 90,
    decay: 0.91,
    spread: 100,
    startVelocity: 25,
    elementCount: 80
  });

  const { reward: rewardCourseCollector, isAnimating: isAnimatingCollector } = useReward('courseCollector', 'confetti', {
    lifetime: 200,
    angle: 90,
    decay: 0.91,
    spread: 100,
    startVelocity: 25,
    elementCount: 80
  });

  // Track unlocked achievements and trigger confetti
  const [unlockedAchievements, setUnlockedAchievements] = useState({
    quickLearner: false,
    progressMaster: false,
    courseCollector: false
  });

  useEffect(() => {
    const quickLearnerUnlocked = totalCompletedLessons > 0;
    const progressMasterUnlocked = enrolledCourses.some(id => (courseProgress[id]?.progress || 0) >= 50);
    const courseCollectorUnlocked = enrolledCourses.length >= 3;

    if (quickLearnerUnlocked && !unlockedAchievements.quickLearner) {
      setTimeout(() => rewardQuickLearner(), 500);
      setUnlockedAchievements(prev => ({ ...prev, quickLearner: true }));
    }
    if (progressMasterUnlocked && !unlockedAchievements.progressMaster) {
      setTimeout(() => rewardProgressMaster(), 700);
      setUnlockedAchievements(prev => ({ ...prev, progressMaster: true }));
    }
    if (courseCollectorUnlocked && !unlockedAchievements.courseCollector) {
      setTimeout(() => rewardCourseCollector(), 900);
      setUnlockedAchievements(prev => ({ ...prev, courseCollector: true }));
    }
  }, [totalCompletedLessons, enrolledCourses, courseProgress]);

  if (enrolledCourses.length === 0) {
    return (
      <motion.div
        className="dashboard"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container">
          <motion.div
            className="empty-state"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <BookOpen size={64} />
            <h2>No Courses Yet</h2>
            <p>Start learning by enrolling in a course</p>
            <button className="btn-primary" onClick={() => navigate('/')}>
              Browse Courses
            </button>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="dashboard"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <motion.div
          className="dashboard-header"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div>
            <h1>My Learning Dashboard</h1>
            <p>Track your progress and continue where you left off</p>
          </div>
        </motion.div>

        <div className="stats-grid">
          <motion.div
            className="stat-card glassmorphism"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2, type: 'spring', stiffness: 100 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <motion.div
              className="stat-icon enrolled"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <BookOpen size={24} />
            </motion.div>
            <div className="stat-content">
              <div className="stat-value">
                <AnimatedCounter value={enrolledCourses.length} />
              </div>
              <div className="stat-label">Enrolled Courses</div>
            </div>
          </motion.div>

          <motion.div
            className="stat-card glassmorphism"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3, type: 'spring', stiffness: 100 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <motion.div
              className="stat-icon progress"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <TrendingUp size={24} />
            </motion.div>
            <div className="stat-content">
              <div className="stat-value">
                <AnimatedCounter value={overallProgress} suffix="%" />
              </div>
              <div className="stat-label">Overall Progress</div>
            </div>
            <div className="circular-progress-overlay">
              <CircularProgress progress={overallProgress} size={80} strokeWidth={6} />
            </div>
          </motion.div>

          <motion.div
            className="stat-card glassmorphism"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4, type: 'spring', stiffness: 100 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <motion.div
              className="stat-icon completed"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Award size={24} />
            </motion.div>
            <div className="stat-content">
              <div className="stat-value">
                <AnimatedCounter value={totalCompletedLessons} />
              </div>
              <div className="stat-label">Lessons Completed</div>
            </div>
          </motion.div>

          <motion.div
            className="stat-card glassmorphism"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5, type: 'spring', stiffness: 100 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <motion.div
              className="stat-icon time"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Clock size={24} />
            </motion.div>
            <div className="stat-content">
              <div className="stat-value">
                <AnimatedCounter
                  value={enrolledCoursesData.reduce((acc, course) => {
                    const hours = parseInt(course.duration);
                    return acc + hours;
                  }, 0)}
                  suffix="h"
                />
              </div>
              <div className="stat-label">Total Learning Time</div>
            </div>
          </motion.div>
        </div>

        <motion.section
          className="courses-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="section-header">
            <h2>Continue Learning</h2>
            <p>Pick up where you left off</p>
          </div>

          <div className="enrolled-courses">
            {enrolledCoursesData.map((course, index) => {
              const progress = courseProgress[course.id];
              const nextLesson = getContinueLearningLesson(course);

              return (
                <motion.div
                  key={course.id}
                  className="enrolled-course-card glassmorphism"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.7 + index * 0.1,
                    type: 'spring',
                    stiffness: 100
                  }}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <motion.div
                    className="course-thumbnail"
                    onClick={() => navigate(`/course/${course.id}`)}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img src={course.thumbnail} alt={course.title} />
                    <motion.div
                      className="thumbnail-overlay"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        transition={{ duration: 0.2 }}
                      >
                        <PlayCircle size={48} />
                      </motion.div>
                    </motion.div>
                  </motion.div>

                  <div className="course-info">
                    <div className="course-meta-top">
                      <motion.span
                        className="course-category"
                        whileHover={{ scale: 1.05 }}
                      >
                        {course.category}
                      </motion.span>
                      <motion.span
                        className="course-level"
                        whileHover={{ scale: 1.05 }}
                      >
                        {course.level}
                      </motion.span>
                    </div>

                    <h3
                      className="course-title"
                      onClick={() => navigate(`/course/${course.id}`)}
                    >
                      {course.title}
                    </h3>

                    <p className="course-instructor">{course.instructor}</p>

                    <div className="progress-section">
                      <div className="progress-header">
                        <span className="progress-label">Your progress</span>
                        <span className="progress-percentage">
                          {progress?.progress || 0}%
                        </span>
                      </div>
                      <div className="progress-bar">
                        <motion.div
                          className="progress-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${progress?.progress || 0}%` }}
                          transition={{ duration: 1, delay: 0.8 + index * 0.1, ease: 'easeOut' }}
                        />
                      </div>
                      <div className="progress-stats">
                        <span>
                          {progress?.completedLessons?.length || 0} of{' '}
                          {progress?.totalLessons || 0} lessons complete
                        </span>
                      </div>
                    </div>

                    <motion.button
                      className="btn-continue"
                      onClick={() => {
                        if (nextLesson) {
                          navigate(`/learn/${course.id}/${nextLesson.id}`);
                        }
                      }}
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {progress?.progress > 0 ? 'Continue Learning' : 'Start Course'}
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          className="achievements-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <h2>Your Achievements</h2>
          <div className="achievements-grid">
            <motion.div
              className="achievement-card glassmorphism"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                duration: 0.6,
                delay: 1.1,
                type: 'spring',
                stiffness: 150,
                damping: 15
              }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div id="quickLearner" style={{ position: 'relative', display: 'inline-block' }}>
                <motion.div
                  className="achievement-icon"
                  animate={
                    totalCompletedLessons > 0
                      ? {
                          scale: [1, 1.2, 1],
                          rotate: [0, 10, -10, 0]
                        }
                      : {}
                  }
                  transition={{ duration: 0.5, delay: 1.2 }}
                >
                  <Award size={32} />
                </motion.div>
              </div>
              <h4>Quick Learner</h4>
              <p>Complete your first lesson</p>
              <motion.div
                className={`achievement-status ${totalCompletedLessons > 0 ? 'unlocked' : ''}`}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 1.3 }}
              >
                {totalCompletedLessons > 0 ? 'Unlocked' : 'Locked'}
              </motion.div>
            </motion.div>

            <motion.div
              className="achievement-card glassmorphism"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                duration: 0.6,
                delay: 1.2,
                type: 'spring',
                stiffness: 150,
                damping: 15
              }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div id="progressMaster" style={{ position: 'relative', display: 'inline-block' }}>
                <motion.div
                  className="achievement-icon"
                  animate={
                    enrolledCourses.some(id => (courseProgress[id]?.progress || 0) >= 50)
                      ? {
                          scale: [1, 1.2, 1],
                          rotate: [0, 10, -10, 0]
                        }
                      : {}
                  }
                  transition={{ duration: 0.5, delay: 1.3 }}
                >
                  <TrendingUp size={32} />
                </motion.div>
              </div>
              <h4>Progress Master</h4>
              <p>Reach 50% progress in any course</p>
              <motion.div
                className={`achievement-status ${
                  enrolledCourses.some(id => (courseProgress[id]?.progress || 0) >= 50)
                    ? 'unlocked'
                    : ''
                }`}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 1.4 }}
              >
                {enrolledCourses.some(id => (courseProgress[id]?.progress || 0) >= 50)
                  ? 'Unlocked'
                  : 'Locked'}
              </motion.div>
            </motion.div>

            <motion.div
              className="achievement-card glassmorphism"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                duration: 0.6,
                delay: 1.3,
                type: 'spring',
                stiffness: 150,
                damping: 15
              }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div id="courseCollector" style={{ position: 'relative', display: 'inline-block' }}>
                <motion.div
                  className="achievement-icon"
                  animate={
                    enrolledCourses.length >= 3
                      ? {
                          scale: [1, 1.2, 1],
                          rotate: [0, 10, -10, 0]
                        }
                      : {}
                  }
                  transition={{ duration: 0.5, delay: 1.4 }}
                >
                  <BookOpen size={32} />
                </motion.div>
              </div>
              <h4>Course Collector</h4>
              <p>Enroll in 3 or more courses</p>
              <motion.div
                className={`achievement-status ${enrolledCourses.length >= 3 ? 'unlocked' : ''}`}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 1.5 }}
              >
                {enrolledCourses.length >= 3 ? 'Unlocked' : 'Locked'}
              </motion.div>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}

export default Dashboard;
