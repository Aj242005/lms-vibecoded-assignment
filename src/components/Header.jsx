import { Link, useLocation } from 'react-router-dom';
import { SignedIn, SignedOut, UserButton } from '@clerk/clerk-react';
import { BookOpen, Home, LayoutDashboard, Search, Bell, LogIn, X, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import './Header.css';

function Header({ enrolledCount }) {
  const location = useLocation();
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const headerShadow = useTransform(
    scrollY,
    [0, 100],
    ['0 2px 8px rgba(0, 0, 0, 0.08)', '0 4px 16px rgba(0, 0, 0, 0.12)']
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sample notifications
  const notifications = [
    { id: 1, title: 'New course available!', message: 'Check out Advanced React Patterns', time: '2 hours ago', read: false },
    { id: 2, title: 'Achievement unlocked!', message: 'You completed your first lesson', time: '1 day ago', read: false },
    { id: 3, title: 'Certificate ready', message: 'Your completion certificate is ready to download', time: '2 days ago', read: true }
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <motion.header
      className="header"
      style={{
        boxShadow: headerShadow,
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.98)' : '#fff',
        backdropFilter: isScrolled ? 'blur(10px)' : 'none'
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="header-container">
        <Link to="/" className="logo">
          <motion.div
            whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <BookOpen className="logo-icon" />
          </motion.div>
          <span className="logo-text">Exceptionals</span>
        </Link>

        <nav className="nav">
          <Link
            to="/"
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            <Home size={20} />
            <span>Home</span>
          </Link>
          <Link
            to="/dashboard"
            className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
          >
            <LayoutDashboard size={20} />
            <span>My Learning</span>
            {enrolledCount > 0 && (
              <span className="badge">{enrolledCount}</span>
            )}
          </Link>
        </nav>

        <div className="header-actions">
          <div className="search-bar">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search for courses..."
              className="search-input"
            />
          </div>

          <SignedIn>
            <motion.button
              className="icon-button theme-toggle"
              onClick={toggleDarkMode}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <motion.div
                initial={false}
                animate={{ rotate: isDarkMode ? 360 : 0 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
              >
                {isDarkMode ? <Sun size={22} /> : <Moon size={22} />}
              </motion.div>
            </motion.button>

            <div className="notifications-wrapper">
              <motion.button
                className="icon-button"
                onClick={() => setShowNotifications(!showNotifications)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <motion.span
                    className="notification-badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500 }}
                  >
                    {unreadCount}
                  </motion.span>
                )}
              </motion.button>

              <AnimatePresence>
                {showNotifications && (
                  <>
                    <motion.div
                      className="notifications-backdrop"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setShowNotifications(false)}
                    />
                    <motion.div
                      className="notifications-dropdown"
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="notifications-header">
                        <h3>Notifications</h3>
                        <button
                          className="close-notifications"
                          onClick={() => setShowNotifications(false)}
                        >
                          <X size={18} />
                        </button>
                      </div>
                      <div className="notifications-list">
                        {notifications.length === 0 ? (
                          <div className="no-notifications">
                            <Bell size={32} />
                            <p>No notifications yet</p>
                          </div>
                        ) : (
                          notifications.map((notification) => (
                            <motion.div
                              key={notification.id}
                              className={`notification-item ${!notification.read ? 'unread' : ''}`}
                              whileHover={{ backgroundColor: '#f8f9fa' }}
                            >
                              <div className="notification-content">
                                <h4>{notification.title}</h4>
                                <p>{notification.message}</p>
                                <span className="notification-time">{notification.time}</span>
                              </div>
                              {!notification.read && <div className="unread-dot" />}
                            </motion.div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <div className="user-menu">
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: 'clerk-avatar',
                    userButtonPopoverCard: 'clerk-popover',
                  },
                }}
                afterSignOutUrl="/"
              />
            </div>
          </SignedIn>

          <SignedOut>
            <motion.div
              className="auth-buttons"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Link to="/sign-in" className="btn-sign-in">
                <LogIn size={18} />
                Sign In
              </Link>
              <Link to="/sign-up" className="btn-sign-up">
                Get Started
              </Link>
            </motion.div>
          </SignedOut>
        </div>
      </div>
    </motion.header>
  );
}

export default Header;
