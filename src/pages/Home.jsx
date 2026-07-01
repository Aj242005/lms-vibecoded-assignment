import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion';
import { Star, Clock, Users, TrendingUp, Filter } from 'lucide-react';
import { coursesData, categories } from '../data/courses';
import './Home.css';

// Animated counter component
function AnimatedCounter({ value, duration = 2 }) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef();
  const isInView = useInView(nodeRef, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
    const suffix = value.replace(/[0-9,]/g, '');
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * numericValue));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, value, duration]);

  return (
    <span ref={nodeRef}>
      {count.toLocaleString()}{value.match(/[^0-9,]/g)?.join('')}
    </span>
  );
}

// 3D Tilt Card Component
function TiltCard({ children, onClick }) {
  const cardRef = useRef(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const rotateXSpring = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const rotateYSpring = useSpring(rotateY, { stiffness: 300, damping: 30 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    const rotateYValue = (mouseX / rect.width) * 15;
    const rotateXValue = -(mouseY / rect.height) * 15;

    rotateX.set(rotateXValue);
    rotateY.set(rotateYValue);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        rotateX: rotateXSpring,
        rotateY: rotateYSpring,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ scale: 1.02, z: 50 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 20,
      }}
    >
      {children}
    </motion.div>
  );
}

function Home() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [sortBy, setSortBy] = useState('popularity');

  const filteredCourses = coursesData.filter(course =>
    selectedCategory === 'All Categories' || course.category === selectedCategory
  );

  const sortedCourses = [...filteredCourses].sort((a, b) => {
    if (sortBy === 'popularity') return b.students - a.students;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return 0;
  });

  return (
    <motion.div
      className="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <section className="hero">
        <div className="hero-content">
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: 'spring',
              stiffness: 100,
              damping: 15,
              delay: 0.1
            }}
          >
            Learn Anything, <span className="gradient-text">Anytime</span>
          </motion.h1>
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: 'spring',
              stiffness: 100,
              damping: 15,
              delay: 0.2
            }}
          >
            Build skills with courses, certificates, and degrees online from world-class
            universities and companies
          </motion.p>
          <motion.div
            className="hero-stats"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 0.3,
                },
              },
            }}
          >
            <motion.div
              className="stat"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    type: 'spring',
                    stiffness: 100,
                    damping: 12,
                  }
                },
              }}
            >
              <div className="stat-number">
                <AnimatedCounter value="50,000+" duration={2.5} />
              </div>
              <div className="stat-label">Online Courses</div>
            </motion.div>
            <motion.div
              className="stat"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    type: 'spring',
                    stiffness: 100,
                    damping: 12,
                  }
                },
              }}
            >
              <div className="stat-number">
                <AnimatedCounter value="100K+" duration={2.5} />
              </div>
              <div className="stat-label  ">Expert Instructors</div>
            </motion.div>
            <motion.div
              className="stat"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    type: 'spring',
                    stiffness: 100,
                    damping: 12,
                  }
                },
              }}
            >
              <div className="stat-number">
                <AnimatedCounter value="2M+" duration={2.5} />
              </div>
              <div className="stat-label ">Active Students</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="courses-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              type: 'spring',
              stiffness: 100,
              damping: 15,
            }}
          >
            <div>
              <h2 className="section-title">Featured Courses</h2>
              <p className="section-subtitle">
                Explore our most popular courses chosen by learners worldwide
              </p>
            </div>
          </motion.div>

          <motion.div
            className="filters"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              type: 'spring',
              stiffness: 100,
              damping: 15,
              delay: 0.1,
            }}
          >
            <motion.div
              className="category-filters"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.05,
                  },
                },
              }}
            >
              {categories.map(cat => (
                <motion.button
                  key={cat}
                  className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                  variants={{
                    hidden: { opacity: 0, scale: 0.8 },
                    visible: {
                      opacity: 1,
                      scale: 1,
                      transition: {
                        type: 'spring',
                        stiffness: 300,
                        damping: 20,
                      }
                    },
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {cat}
                </motion.button>
              ))}
            </motion.div>
            <motion.div
              className="sort-filter"
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
              <Filter size={18} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="popularity">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </motion.div>
          </motion.div>

          <motion.div
            className="courses-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.12,
                  delayChildren: 0.2,
                },
              },
            }}
          >
            {sortedCourses.map(course => (
              <TiltCard
                key={course.id}
                onClick={() => navigate(`/course/${course.id}`)}
              >
                <div className="course-card">
                  {course.bestseller && (
                    <motion.div
                      className="bestseller-badge"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 20,
                        delay: 0.3,
                      }}
                    >
                      <TrendingUp size={14} />
                      Bestseller
                    </motion.div>
                  )}
                  <div className="course-thumbnail">
                    <motion.img
                      src={course.thumbnail}
                      alt={course.title}
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    />
                    <motion.div
                      className="course-overlay"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.button
                        className="preview-btn"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                      >
                        Preview Course
                      </motion.button>
                    </motion.div>
                  </div>
                  <div className="course-content">
                    <motion.div
                      className="course-category"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                    >
                      {course.category}
                    </motion.div>
                    <h3 className="course-title">{course.title}</h3>
                    <p className="course-instructor">{course.instructor}</p>
                    <div className="course-meta">
                      <div className="rating">
                        <span className="rating-value">{course.rating}</span>
                        <div className="stars">
                          {[...Array(5)].map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, scale: 0 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{
                                delay: 0.3 + i * 0.05,
                                type: 'spring',
                                stiffness: 300,
                                damping: 20,
                              }}
                              style={{ display: 'inline-block' }}
                            >
                              <Star
                                size={14}
                                fill={i < Math.floor(course.rating) ? '#fbbf24' : 'none'}
                                stroke={i < Math.floor(course.rating) ? '#fbbf24' : '#d1d5db'}
                              />
                            </motion.div>
                          ))}
                        </div>
                        <span className="reviews">({course.reviews.toLocaleString()})</span>
                      </div>
                    </div>
                    <div className="course-stats">
                      <div className="stat-item">
                        <Clock size={16} />
                        <span>{course.duration}</span>
                      </div>
                      <div className="stat-item">
                        <Users size={16} />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="course-footer">
                      <div className="course-pricing">
                        <span className="current-price">₹{course.price}</span>
                        <span className="original-price">₹{course.originalPrice}</span>
                      </div>
                      <span className="course-level">{course.level}</span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}

export default Home;
