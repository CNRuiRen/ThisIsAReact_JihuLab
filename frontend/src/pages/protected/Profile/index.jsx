
import { useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
// import './Profile.module.css';

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });

  const handleSave = () => {
    // 这里应该是更新用户信息的 API 调用
    console.log('保存用户信息:', formData);
    setIsEditing(false);
    alert('个人信息已更新（演示功能）');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="profile">
      <div className="profile-header">
        <h1>个人资料</h1>
        <button 
          className="edit-button"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? '取消' : '编辑'}
        </button>
      </div>

      <div className="profile-content">
        <div className="avatar-section">
          <img 
            src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}`} 
            alt="头像" 
            className="avatar"
          />
        </div>

        <div className="info-section">
          {isEditing ? (
            <div className="edit-form">
              <div className="form-group">
                <label>姓名</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>邮箱</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <button className="save-button" onClick={handleSave}>
                保存更改
              </button>
            </div>
          ) : (
            <div className="info-display">
              <div className="info-item">
                <label>姓名:</label>
                <span>{user?.name}</span>
              </div>
              <div className="info-item">
                <label>邮箱:</label>
                <span>{user?.email}</span>
              </div>
              <div className="info-item">
                <label>角色:</label>
                <span className={`role-badge role-${user?.role}`}>
                  {user?.role}
                </span>
              </div>
              <div className="info-item">
                <label>用户ID:</label>
                <span>{user?.id}</span>
              </div>
              <div className="info-item">
                <label>注册时间:</label>
                <span>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;