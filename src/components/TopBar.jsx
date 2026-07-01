import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, Moon, Sun, Settings, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './TopBar.css';

function TopBar() {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock user data for display
  const user = {
    fullName: 'Guest User',
    firstName: 'Guest',
    imageUrl: null
  };

  const notifications = [
    { id: 1, title: 'New course enrollment', message: 'John Doe enrolled in React Basics', time: '5m ago', unread: true },
    { id: 2, title: 'Assignment submitted', message: 'Sarah submitted her final project', time: '1h ago', unread: true },
    { id: 3, title: 'Course completed', message: 'Mike completed Python Masterclass', time: '3h ago', unread: false }
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="top-bar">
      <div className="search-container">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          placeholder="Search anything"
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="top-bar-actions">
        <motion.button
          className="icon-btn"
          onClick={toggleDarkMode}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </motion.button>

        <div className="notification-wrapper">
          <motion.button
            className="icon-btn notification-btn"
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
                  className="notification-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowNotifications(false)}
                />
                <motion.div
                  className="notification-dropdown"
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                >
                  <div className="notification-header">
                    <h3>Notifications</h3>
                    <button className="mark-all-read">Mark all as read</button>
                  </div>
                  <div className="notification-list">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`notification-item ${notification.unread ? 'unread' : ''}`}
                      >
                        <div className="notification-content">
                          <h4>{notification.title}</h4>
                          <p>{notification.message}</p>
                          <span className="notification-time">{notification.time}</span>
                        </div>
                        {notification.unread && <div className="unread-dot" />}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <motion.button
          className="icon-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Settings size={20} />
        </motion.button>

        <div className="user-profile">
          {user?.imageUrl ? (
            <img src={user.imageUrl} alt={user.fullName || 'User'} className="user-avatar" />
          ) : (
            <div className="user-avatar-placeholder">
              {user?.firstName?.charAt(0) || 'U'}
            </div>
          )}
          <div className="user-info">
            <div className="user-name">{user?.fullName || 'User'}</div>
            <div className="user-role">Student</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
