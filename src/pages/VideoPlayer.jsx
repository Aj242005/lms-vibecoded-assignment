import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  PlayCircle,
  CheckCircle,
  Menu,
  X,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { coursesData } from '../data/courses';
import './VideoPlayer.css';

function VideoPlayer({ updateProgress, courseProgress }) {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const [showSidebar, setShowSidebar] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [lessonDirection, setLessonDirection] = useState(0);

  const course = coursesData.find(c => c.id === parseInt(courseId));
  const progress = courseProgress[parseInt(courseId)];

  if (!course) {
    return <div className="not-found">Course not found</div>;
  }

  let currentLesson = null;
  let currentSectionIndex = -1;
  let currentLessonIndex = -1;

  for (let i = 0; i < course.curriculum.length; i++) {
    const lessonIndex = course.curriculum[i].lessons.findIndex(
      l => l.id === parseInt(lessonId)
    );
    if (lessonIndex !== -1) {
      currentLesson = course.curriculum[i].lessons[lessonIndex];
      currentSectionIndex = i;
      currentLessonIndex = lessonIndex;
      break;
    }
  }

  if (!currentLesson) {
    return <div className="not-found">Lesson not found</div>;
  }

  const getNextLesson = () => {
    const currentSection = course.curriculum[currentSectionIndex];
    if (currentLessonIndex < currentSection.lessons.length - 1) {
      return currentSection.lessons[currentLessonIndex + 1];
    }
    if (currentSectionIndex < course.curriculum.length - 1) {
      return course.curriculum[currentSectionIndex + 1].lessons[0];
    }
    return null;
  };

  const getPrevLesson = () => {
    if (currentLessonIndex > 0) {
      return course.curriculum[currentSectionIndex].lessons[currentLessonIndex - 1];
    }
    if (currentSectionIndex > 0) {
      const prevSection = course.curriculum[currentSectionIndex - 1];
      return prevSection.lessons[prevSection.lessons.length - 1];
    }
    return null;
  };

  const nextLesson = getNextLesson();
  const prevLesson = getPrevLesson();

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [lessonId]);

  const handleLessonComplete = () => {
    updateProgress(course.id, currentLesson.id);
    if (nextLesson) {
      setLessonDirection(1);
      navigate(`/learn/${courseId}/${nextLesson.id}`);
    }
  };

  const handleNavigateLesson = (lesson, direction) => {
    setLessonDirection(direction);
    navigate(`/learn/${courseId}/${lesson.id}`);
  };

  const isLessonCompleted = (lessonId) => {
    return progress?.completedLessons?.includes(lessonId);
  };

  return (
    <div className="video-player-page">
      <motion.div
        className="player-header"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <motion.button
          className="back-button"
          onClick={() => navigate(`/course/${courseId}`)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft size={20} />
          <span>Back to Course</span>
        </motion.button>
        <h2 className="course-title-header">{course.title}</h2>
        <motion.button
          className="toggle-sidebar"
          onClick={() => setShowSidebar(!showSidebar)}
          whileHover={{ scale: 1.1, rotate: showSidebar ? 180 : 0 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {showSidebar ? <X size={20} /> : <Menu size={20} />}
        </motion.button>
      </motion.div>

      <div className="player-content">
        <motion.div
          className="video-section"
          key={lessonId}
          initial={{ x: lessonDirection * 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
        >
          <motion.div
            className="video-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: isLoading ? 0.5 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <AnimatePresence mode="wait">
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 10
                  }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    style={{
                      width: 50,
                      height: 50,
                      border: '4px solid #334155',
                      borderTop: '4px solid #E879F9',
                      borderRadius: '50%'
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
            <iframe
              src={currentLesson.videoUrl}
              title={currentLesson.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              onLoad={() => setIsLoading(false)}
            />
          </motion.div>

          <motion.div
            className="lesson-info-section"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <div className="lesson-header">
              <div>
                <motion.h1
                  className="lesson-title"
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {currentLesson.title}
                </motion.h1>
                <motion.div
                  className="lesson-meta"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <span>
                    Section {currentSectionIndex + 1}:{' '}
                    {course.curriculum[currentSectionIndex].title}
                  </span>
                  <span>•</span>
                  <span>{currentLesson.duration}</span>
                </motion.div>
              </div>
              <motion.button
                className={`complete-button ${
                  isLessonCompleted(currentLesson.id) ? 'completed' : ''
                }`}
                onClick={handleLessonComplete}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                layout
                transition={{
                  layout: { type: "spring", stiffness: 300, damping: 30 }
                }}
              >
                <motion.div
                  initial={false}
                  animate={{
                    rotate: isLessonCompleted(currentLesson.id) ? 360 : 0,
                    scale: isLessonCompleted(currentLesson.id) ? [1, 1.2, 1] : 1
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <CheckCircle size={20} />
                </motion.div>
                {isLessonCompleted(currentLesson.id) ? 'Completed' : 'Mark as Complete'}
              </motion.button>
            </div>

            <motion.div
              className="navigation-buttons"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.button
                className="nav-button prev"
                onClick={() => handleNavigateLesson(prevLesson, -1)}
                disabled={!prevLesson}
                whileHover={prevLesson ? { scale: 1.03, x: -5 } : {}}
                whileTap={prevLesson ? { scale: 0.97 } : {}}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <ChevronLeft size={20} />
                Previous Lesson
              </motion.button>
              <motion.button
                className="nav-button next"
                onClick={() => handleNavigateLesson(nextLesson, 1)}
                disabled={!nextLesson}
                whileHover={nextLesson ? { scale: 1.03, x: 5 } : {}}
                whileTap={nextLesson ? { scale: 0.97 } : {}}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                Next Lesson
                <ChevronRight size={20} />
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>

        <AnimatePresence mode="wait">
          {showSidebar && (
            <motion.div
              className="curriculum-sidebar open"
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <motion.div
                className="sidebar-header"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <h3>Course Content</h3>
                <div className="progress-info-sidebar">
                  <motion.span
                    className="progress-text"
                    key={progress?.completedLessons?.length}
                    initial={{ scale: 1 }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.3 }}
                  >
                    {progress?.completedLessons?.length || 0} / {progress?.totalLessons || 0}
                  </motion.span>
                  <div className="progress-bar-small">
                    <motion.div
                      className="progress-fill-small"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress?.progress || 0}%` }}
                      transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="curriculum-list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {course.curriculum.map((section, sectionIdx) => (
                  <motion.div
                    key={section.id}
                    className="sidebar-section"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 * sectionIdx }}
                  >
                    <div className="section-title-sidebar">
                      <BookOpen size={16} />
                      <span>
                        Section {sectionIdx + 1}: {section.title}
                      </span>
                    </div>
                    <div className="lessons-list-sidebar">
                      {section.lessons.map((lesson, lessonIdx) => {
                        const isActive = lesson.id === parseInt(lessonId);
                        const isCompleted = isLessonCompleted(lesson.id);

                        return (
                          <motion.div
                            key={lesson.id}
                            className={`lesson-item-sidebar ${isActive ? 'active' : ''} ${
                              isCompleted ? 'completed' : ''
                            }`}
                            onClick={() => {
                              const direction = lesson.id > parseInt(lessonId) ? 1 : -1;
                              handleNavigateLesson(lesson, direction);
                            }}
                            initial={{ x: -10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.05 * lessonIdx }}
                            whileHover={{
                              x: 5,
                              backgroundColor: '#334155',
                              transition: { type: "spring", stiffness: 400, damping: 25 }
                            }}
                            whileTap={{ scale: 0.98 }}
                            layout
                          >
                            <div className="lesson-content-sidebar">
                              <motion.div
                                initial={false}
                                animate={{
                                  rotate: isCompleted ? [0, 360] : 0,
                                  scale: isCompleted ? 1 : 1
                                }}
                                transition={{ duration: 0.5 }}
                              >
                                {isCompleted ? (
                                  <CheckCircle size={18} className="completed-icon" />
                                ) : (
                                  <PlayCircle size={18} />
                                )}
                              </motion.div>
                              <span className="lesson-name">{lesson.title}</span>
                            </div>
                            <span className="lesson-duration">{lesson.duration}</span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default VideoPlayer;
