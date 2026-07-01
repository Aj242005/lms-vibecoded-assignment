import { useParams, useNavigate } from 'react-router-dom';
import { Star, Clock, Users, Globe, Award, PlayCircle, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { coursesData } from '../data/courses';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './CoursePage.css';

function CoursePage({ enrollInCourse, isEnrolled, courseProgress }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = coursesData.find(c => c.id === parseInt(id));
  const [expandedSections, setExpandedSections] = useState([0]);

  if (!course) {
    return <div className="not-found">Course not found</div>;
  }

  const enrolled = isEnrolled(course.id);
  const progress = courseProgress[course.id];

  const toggleSection = (sectionId) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const handleEnroll = () => {
    enrollInCourse(course.id);
    navigate('/dashboard');
  };

  const handleWatchLesson = (lessonId) => {
    navigate(`/learn/${course.id}/${lessonId}`);
  };

  const springTransition = {
    type: 'spring',
    stiffness: 300,
    damping: 25
  };

  return (
    <div className="course-page">
      <div className="course-hero">
        <motion.div
          className="course-hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="breadcrumb">
            <span onClick={() => navigate('/')}>Home</span>
            <span>/</span>
            <span>{course.category}</span>
          </div>
          <motion.h1
            className="course-hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            {course.title}
          </motion.h1>
          <motion.p
            className="course-hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {course.description}
          </motion.p>
          <motion.div
            className="course-hero-meta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="rating-large">
              <span className="rating-value">{course.rating}</span>
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill={i < Math.floor(course.rating) ? '#fbbf24' : 'none'}
                    stroke={i < Math.floor(course.rating) ? '#fbbf24' : '#fff'}
                  />
                ))}
              </div>
              <span className="reviews-count">({course.reviews.toLocaleString()} reviews)</span>
            </div>
            <div className="meta-item">
              <Users size={18} />
              <span>{course.students.toLocaleString()} students</span>
            </div>
            <div className="meta-item">
              <Clock size={18} />
              <span>{course.duration} total</span>
            </div>
          </motion.div>
          <motion.div
            className="instructor-info"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <span>Created by</span>
            <strong>{course.instructor}</strong>
          </motion.div>
        </motion.div>
        <motion.div
          className="course-hero-card glassmorphism"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <motion.div
            className="preview-container"
            whileHover={{ scale: 1.02 }}
            transition={springTransition}
          >
            <motion.img
              src={course.thumbnail}
              alt={course.title}
              className="preview-image"
              style={{ transformStyle: 'preserve-3d' }}
              whileHover={{
                rotateY: 5,
                rotateX: 5,
              }}
              transition={springTransition}
            />
            <motion.div
              className="play-overlay"
              whileHover={{ scale: 1.1 }}
              transition={springTransition}
            >
              <PlayCircle size={64} />
            </motion.div>
          </motion.div>
          <div className="price-section">
            <motion.div
              className="price-info"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span className="current-price">₹{course.price}</span>
              <span className="original-price">₹{course.originalPrice}</span>
              <span className="discount">
                {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% off
              </span>
            </motion.div>
            <AnimatePresence mode="wait">
              {enrolled ? (
                <motion.div
                  className="enrolled-section"
                  key="enrolled"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={springTransition}
                >
                  <div className="progress-info">
                    <div className="progress-bar">
                      <motion.div
                        className="progress-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress?.progress || 0}%` }}
                        transition={{
                          duration: 1.5,
                          ease: "easeOut"
                        }}
                      />
                    </div>
                    <span className="progress-text">{progress?.progress || 0}% Complete</span>
                  </div>
                  <motion.button
                    className="btn-primary"
                    onClick={() => navigate('/dashboard')}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={springTransition}
                  >
                    Continue Learning
                  </motion.button>
                </motion.div>
              ) : (
                <motion.button
                  key="enroll"
                  className="btn-primary"
                  onClick={handleEnroll}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={springTransition}
                >
                  Enroll Now
                </motion.button>
              )}
            </AnimatePresence>
          </div>
          <motion.div
            className="course-includes"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h4>This course includes:</h4>
            <ul>
              {[
                { icon: Clock, text: `${course.duration} on-demand video` },
                { icon: Award, text: 'Certificate of completion' },
                { icon: Globe, text: 'Full lifetime access' },
                { icon: Users, text: 'Access on mobile and desktop' }
              ].map((item, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + idx * 0.1 }}
                >
                  <item.icon size={16} />
                  <span>{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>

      <div className="course-content-section">
        <div className="container">
          <div className="content-grid">
            <div className="main-content">
              <motion.section
                className="info-section"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                <h2>What you'll learn</h2>
                <div className="learning-outcomes">
                  {course.learningOutcomes.map((outcome, idx) => (
                    <motion.div
                      key={idx}
                      className="outcome-item"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{
                        delay: idx * 0.1,
                        duration: 0.5,
                        ...springTransition
                      }}
                    >
                      <CheckCircle size={20} />
                      <span>{outcome}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              <motion.section
                className="curriculum-section"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                <h2>Course Curriculum</h2>
                <motion.div
                  className="curriculum-meta"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <span>{course.sections} sections</span>
                  <span>•</span>
                  <span>{course.lectures} lectures</span>
                  <span>•</span>
                  <span>{course.duration} total length</span>
                </motion.div>
                <div className="curriculum-list">
                  {course.curriculum.map((section, idx) => (
                    <motion.div
                      key={section.id}
                      className="curriculum-section-item"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{
                        delay: idx * 0.1,
                        duration: 0.4
                      }}
                      layout
                    >
                      <motion.div
                        className="section-header"
                        onClick={() => toggleSection(idx)}
                        whileHover={{ backgroundColor: '#f5f5f5' }}
                        whileTap={{ scale: 0.99 }}
                        transition={springTransition}
                      >
                        <div className="section-title">
                          <motion.div
                            animate={{ rotate: expandedSections.includes(idx) ? 180 : 0 }}
                            transition={springTransition}
                          >
                            {expandedSections.includes(idx) ? (
                              <ChevronUp size={20} />
                            ) : (
                              <ChevronDown size={20} />
                            )}
                          </motion.div>
                          <span>Section {idx + 1}: {section.title}</span>
                        </div>
                        <span className="lesson-count">
                          {section.lessons.length} lessons
                        </span>
                      </motion.div>
                      <AnimatePresence initial={false}>
                        {expandedSections.includes(idx) && (
                          <motion.div
                            className="lessons-list"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              height: { ...springTransition },
                              opacity: { duration: 0.2 }
                            }}
                          >
                            {section.lessons.map((lesson, lessonIdx) => {
                              const isCompleted = progress?.completedLessons?.includes(lesson.id);
                              return (
                                <motion.div
                                  key={lesson.id}
                                  className={`lesson-item ${lesson.preview || enrolled ? 'clickable' : 'locked'}`}
                                  onClick={() => {
                                    if (lesson.preview || enrolled) {
                                      handleWatchLesson(lesson.id);
                                    }
                                  }}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{
                                    delay: lessonIdx * 0.05,
                                    ...springTransition
                                  }}
                                  whileHover={lesson.preview || enrolled ? {
                                    x: 4,
                                    backgroundColor: '#fafafa'
                                  } : {}}
                                  layout
                                >
                                  <div className="lesson-info">
                                    {isCompleted ? (
                                      <CheckCircle size={18} className="completed-icon" />
                                    ) : (
                                      <PlayCircle size={18} />
                                    )}
                                    <span className={isCompleted ? 'completed' : ''}>
                                      {lesson.title}
                                    </span>
                                    {lesson.preview && !enrolled && (
                                      <span className="preview-badge">Preview</span>
                                    )}
                                  </div>
                                  <span className="lesson-duration">{lesson.duration}</span>
                                </motion.div>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            </div>

            <motion.div
              className="sidebar"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="instructor-card">
                <h3>Instructor</h3>
                <div className="instructor-details">
                  <motion.div
                    className="instructor-avatar"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={springTransition}
                  >
                    {course.instructor.charAt(0)}
                  </motion.div>
                  <div>
                    <h4>{course.instructor}</h4>
                    <p>Expert Instructor</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoursePage;
