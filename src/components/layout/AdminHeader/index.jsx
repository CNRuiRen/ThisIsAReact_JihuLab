import { useAuth } from '../../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import './AdminHeader.module.css';

const AdminHeader = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="admin-header">
      <div className="admin-header-content">
        <div className="admin-logo">
          <h1>管理后台</h1>
        </div>
        
        <div className="admin-user-info">
          <span>管理员: {user?.name}</span>
          <Link to="/dashboard" className="back-to-app">返回应用</Link>
          <button onClick={handleLogout} className="logout-btn">退出</button>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;