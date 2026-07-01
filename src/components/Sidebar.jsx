import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  MessageSquare,
  Calendar,
  BookOpen,
  GraduationCap,
  Users,
  DollarSign,
  LogOut,
  Zap
} from 'lucide-react';
import './Sidebar.css';

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: MessageSquare, label: 'Messages', path: '/messages' },
    { icon: Calendar, label: 'Calendar', path: '/calendar' },
    { icon: BookOpen, label: 'Enrollments', path: '/enrollments' },
    { icon: GraduationCap, label: 'Courses', path: '/' },
    { icon: Users, label: 'Instructors', path: '/instructors' },
    { icon: Users, label: 'Students', path: '/students' },
    { icon: DollarSign, label: 'Financials', path: '/financials' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <GraduationCap className="logo-icon" />
          <span className="logo-text">Exceptionals</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.path}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Link
              to={item.path}
              className={`sidebar-item ${isActive(item.path) ? 'active' : ''}`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </Link>
          </motion.div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <motion.div
          className="upgrade-card"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="upgrade-illustration">
            <Zap className="zap-icon" />
          </div>
          <h3>Upgrade to Pro</h3>
          <p>Unlock advanced features & enhance your LMS experience!</p>
          <button className="upgrade-button">Upgrade Now</button>
        </motion.div>

        <button className="sign-out-button">
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
