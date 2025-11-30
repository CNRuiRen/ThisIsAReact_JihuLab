
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <h1>欢迎回来, {user?.name}!</h1>
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>快速导航</h3>
          <Link to="/profile">个人资料</Link>
          <Link to="/settings">设置</Link>
          {user?.role === 'admin' && (
            <Link to="/admin">管理后台</Link>
          )}
        </div>
        <div className="dashboard-card">
          <h3>用户信息</h3>
          <p>邮箱: {user?.email}</p>
          <p>角色: {user?.role}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;