import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  PlayCircle,
  CheckCircle,
  BookOpen,
  Bot,
  Send,
  Save,
  X,
  StickyNote,
  MessageSquare
} from 'lucide-react';
import { coursesData } from '../data/courses';
import './VideoPlayerEnhanced.css';

function VideoPlayerEnhanced({ updateProgress, courseProgress }) {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const [showSidebar, setShowSidebar] = useState(true);
  const [activeTab, setActiveTab] = useState('curriculum'); // 'curriculum', 'notes', 'ai-chat'
  const [notes, setNotes] = useState('');
  const [savedNotes, setSavedNotes] = useState({});
  const [aiMessages, setAiMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi! I\'m your AI learning assistant. Ask me anything about this lesson!'
    }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const course = coursesData.find(c => c.id === parseInt(courseId));
  const progress = courseProgress[parseInt(courseId)];

  useEffect(() => {
    // Load saved notes for this lesson
    const saved = localStorage.getItem(`notes_${courseId}_${lessonId}`);
    if (saved) {
      setNotes(saved);
      setSavedNotes(prev => ({ ...prev, [`${courseId}_${lessonId}`]: saved }));
    } else {
      setNotes('');
    }
  }, [courseId, lessonId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiMessages]);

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

  const handleSaveNotes = () => {
    localStorage.setItem(`notes_${courseId}_${lessonId}`, notes);
    setSavedNotes(prev => ({ ...prev, [`${courseId}_${lessonId}`]: notes }));
    // Show toast notification
    const toast = document.createElement('div');
    toast.className = 'notes-toast';
    toast.textContent = 'Notes saved successfully!';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  };

  const handleAiSubmit = async (e) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userMessage = { role: 'user', content: aiInput };
    setAiMessages(prev => [...prev, userMessage]);
    setAiInput('');
    setIsAiTyping(true);

    // Simulate AI response (placeholder)
    setTimeout(() => {
      const responses = [
        `Great question! In this lesson about "${currentLesson.title}", we're covering ${course.title}. This concept is fundamental because it helps you understand how to apply these principles in real-world scenarios.`,
        `Let me help you with that! Based on what we're learning in this section, the key takeaway is to practice consistently. Would you like me to break down any specific part of the video?`,
        `That's an excellent observation! The instructor mentioned this point at around the ${currentLesson.duration} mark. This connects to the broader theme of ${course.category} that we're exploring in this course.`,
        `I understand your confusion. Let me clarify: this lesson builds upon the previous concepts we covered in Section ${currentSectionIndex}. Try reviewing the earlier lessons if you need more context!`,
        `Perfect timing for this question! The technique shown in this video is widely used in the industry. I'd recommend taking notes on the practical examples the instructor provides.`
      ];

      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      const aiResponse = { role: 'assistant', content: randomResponse };

      setAiMessages(prev => [...prev, aiResponse]);
      setIsAiTyping(false);
    }, 1500);
  };

  const handleLessonComplete = () => {
    updateProgress(course.id, currentLesson.id);
    if (nextLesson) {
      navigate(`/learn/${courseId}/${nextLesson.id}`);
    }
  };

  const isLessonCompleted = (lessonId) => {
    return progress?.completedLessons?.includes(lessonId);
  };

  return (
    <div className="video-player-enhanced">
      <motion.div
        className="player-header-enhanced"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <button className="back-btn-enhanced" onClick={() => navigate(`/course/${courseId}`)}>
          <ChevronLeft size={20} />
          <span>Back to Course</span>
        </button>
        <h2 className="course-title-enhanced">{course.title}</h2>
        <button
          className="toggle-sidebar-btn"
          onClick={() => setShowSidebar(!showSidebar)}
        >
          <BookOpen size={20} />
        </button>
      </motion.div>

      <div className="player-content-enhanced">
        <div className="video-section-enhanced">
          <div className="video-container-enhanced">
            <iframe
              src={currentLesson.videoUrl}
              title={currentLesson.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="lesson-info-enhanced">
            <div className="lesson-header-enhanced">
              <div>
                <h1 className="lesson-title-enhanced">{currentLesson.title}</h1>
                <div className="lesson-meta-enhanced">
                  <span>Section {currentSectionIndex + 1}: {course.curriculum[currentSectionIndex].title}</span>
                  <span>•</span>
                  <span>{currentLesson.duration}</span>
                </div>
              </div>
              <button
                className={`complete-btn-enhanced ${isLessonCompleted(currentLesson.id) ? 'completed' : ''}`}
                onClick={handleLessonComplete}
              >
                <CheckCircle size={20} />
                {isLessonCompleted(currentLesson.id) ? 'Completed' : 'Mark Complete'}
              </button>
            </div>

            <div className="navigation-buttons-enhanced">
              <button
                className="nav-btn-enhanced prev"
                onClick={() => navigate(`/learn/${courseId}/${prevLesson.id}`)}
                disabled={!prevLesson}
              >
                <ChevronLeft size={20} />
                Previous
              </button>
              <button
                className="nav-btn-enhanced next"
                onClick={() => navigate(`/learn/${courseId}/${nextLesson.id}`)}
                disabled={!nextLesson}
              >
                Next
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showSidebar && (
            <motion.div
              className="sidebar-panel-enhanced"
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="sidebar-tabs">
                <button
                  className={`tab-btn ${activeTab === 'curriculum' ? 'active' : ''}`}
                  onClick={() => setActiveTab('curriculum')}
                >
                  <BookOpen size={18} />
                  <span>Curriculum</span>
                </button>
                <button
                  className={`tab-btn ${activeTab === 'notes' ? 'active' : ''}`}
                  onClick={() => setActiveTab('notes')}
                >
                  <StickyNote size={18} />
                  <span>Notes</span>
                </button>
                <button
                  className={`tab-btn ${activeTab === 'ai-chat' ? 'active' : ''}`}
                  onClick={() => setActiveTab('ai-chat')}
                >
                  <Bot size={18} />
                  <span>AI Assistant</span>
                </button>
              </div>

              <div className="sidebar-content-enhanced">
                {activeTab === 'curriculum' && (
                  <div className="curriculum-panel">
                    <div className="progress-info-panel">
                      <span>Progress</span>
                      <div className="progress-bar-panel">
                        <div
                          className="progress-fill-panel"
                          style={{ width: `${progress?.progress || 0}%` }}
                        />
                      </div>
                      <span>{progress?.completedLessons?.length || 0} / {progress?.totalLessons || 0} lessons</span>
                    </div>

                    <div className="lessons-list-panel">
                      {course.curriculum.map((section, idx) => (
                        <div key={section.id} className="section-panel">
                          <div className="section-title-panel">
                            Section {idx + 1}: {section.title}
                          </div>
                          {section.lessons.map(lesson => (
                            <div
                              key={lesson.id}
                              className={`lesson-item-panel ${lesson.id === parseInt(lessonId) ? 'active' : ''} ${isLessonCompleted(lesson.id) ? 'completed' : ''}`}
                              onClick={() => navigate(`/learn/${courseId}/${lesson.id}`)}
                            >
                              {isLessonCompleted(lesson.id) ? (
                                <CheckCircle size={16} className="check-icon" />
                              ) : (
                                <PlayCircle size={16} />
                              )}
                              <span>{lesson.title}</span>
                              <span className="lesson-duration-panel">{lesson.duration}</span>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'notes' && (
                  <div className="notes-panel">
                    <div className="notes-header">
                      <h3>Lesson Notes</h3>
                      <button className="save-notes-btn" onClick={handleSaveNotes}>
                        <Save size={16} />
                        Save Notes
                      </button>
                    </div>
                    <textarea
                      className="notes-textarea"
                      placeholder="Take notes while watching the video...&#10;&#10;Your notes are automatically saved for each lesson."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                    <div className="notes-info">
                      <StickyNote size={14} />
                      <span>Notes are saved locally for this lesson</span>
                    </div>
                  </div>
                )}

                {activeTab === 'ai-chat' && (
                  <div className="ai-chat-panel">
                    <div className="ai-chat-header">
                      <Bot size={20} />
                      <div>
                        <h3>AI Learning Assistant</h3>
                        <p>Ask questions about the lesson</p>
                      </div>
                    </div>

                    <div className="ai-messages">
                      {aiMessages.map((message, index) => (
                        <motion.div
                          key={index}
                          className={`ai-message ${message.role}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          {message.role === 'assistant' && <Bot size={16} className="message-icon" />}
                          <div className="message-content">{message.content}</div>
                        </motion.div>
                      ))}
                      {isAiTyping && (
                        <div className="ai-message assistant typing">
                          <Bot size={16} className="message-icon" />
                          <div className="typing-indicator">
                            <span></span>
                            <span></span>
                            <span></span>
                          </div>
                        </div>
                      )}
                      <div ref={messagesEndRef} />
                    </div>

                    <form className="ai-input-form" onSubmit={handleAiSubmit}>
                      <input
                        type="text"
                        placeholder="Ask a question about this lesson..."
                        value={aiInput}
                        onChange={(e) => setAiInput(e.target.value)}
                        className="ai-input"
                      />
                      <button type="submit" className="ai-send-btn" disabled={!aiInput.trim()}>
                        <Send size={18} />
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default VideoPlayerEnhanced;
