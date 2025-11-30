import { Link } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import './Dashboard.module.css';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <h1>欢迎回来, {user?.name}!</h1>
      
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>快速导航</h3>
          <div className="nav-links">
            <Link to="/profile" className="nav-link">个人资料</Link>
            <Link to="/settings" className="nav-link">设置</Link>
            {user?.role === 'admin' && (
              <Link to="/admin" className="nav-link admin-link">管理后台</Link>
            )}
          </div>
        </div>
        
        <div className="dashboard-card">
          <h3>用户信息</h3>
          <div className="user-info">
            <p><strong>邮箱:</strong> {user?.email}</p>
            <p><strong>角色:</strong> <span className={`role role-${user?.role}`}>{user?.role}</span></p>
            <p><strong>注册时间:</strong> {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;