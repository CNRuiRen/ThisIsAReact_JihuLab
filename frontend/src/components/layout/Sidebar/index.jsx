import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import './Sidebar.module.css';

const Sidebar = () => {
  const location = useLocation();
  const { user } = useAuth();

  const menuItems = [
    { path: '/dashboard', label: '仪表板', icon: '📊' },
    { path: '/profile', label: '个人资料', icon: '👤' },
    { path: '/settings', label: '设置', icon: '⚙️' },
  ];

  if (user?.role === 'admin') {
    menuItems.push({ path: '/admin', label: '管理后台', icon: '🔧' });
  }

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;