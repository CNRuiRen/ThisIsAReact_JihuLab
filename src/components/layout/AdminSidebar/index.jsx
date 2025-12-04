import { Link, useLocation } from 'react-router-dom';
import './AdminSidebar.module.css';

const AdminSidebar = () => {
  const location = useLocation();

  const adminMenuItems = [
    { path: '/admin', label: '用户管理', icon: '👥' },
    { path: '/admin/analytics', label: '数据分析', icon: '📈' },
    { path: '/admin/settings', label: '系统设置', icon: '🔧' },
  ];

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-header">
        <h3>管理面板</h3>
      </div>
      <nav className="sidebar-nav">
        {adminMenuItems.map(item => (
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

export default AdminSidebar;