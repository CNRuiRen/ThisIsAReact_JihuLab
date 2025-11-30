import { useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
// import './Settings.module.css';

const Settings = () => {
  const { user, logout } = useAuth();
  const [settings, setSettings] = useState({
    notifications: true,
    theme: 'light',
    language: 'zh-CN'
  });

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleLogout = () => {
    if (window.confirm('确定要退出登录吗？')) {
      logout();
    }
  };

  return (
    <div className="settings">
      <h1>设置</h1>
      
      <div className="settings-sections">
        <div className="settings-section">
          <h2>偏好设置</h2>
          <div className="setting-item">
            <label>消息通知</label>
            <div className="switch">
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={(e) => handleSettingChange('notifications', e.target.checked)}
              />
              <span className="slider"></span>
            </div>
          </div>
          
          <div className="setting-item">
            <label>主题模式</label>
            <select 
              value={settings.theme}
              onChange={(e) => handleSettingChange('theme', e.target.value)}
            >
              <option value="light">浅色</option>
              <option value="dark">深色</option>
              <option value="auto">跟随系统</option>
            </select>
          </div>
          
          <div className="setting-item">
            <label>语言</label>
            <select 
              value={settings.language}
              onChange={(e) => handleSettingChange('language', e.target.value)}
            >
              <option value="zh-CN">简体中文</option>
              <option value="en-US">English</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h2>账户设置</h2>
          <div className="setting-item">
            <label>当前用户</label>
            <span>{user?.name} ({user?.email})</span>
          </div>
          <div className="setting-item">
            <label>用户角色</label>
            <span className={`role-badge role-${user?.role}`}>
              {user?.role}
            </span>
          </div>
          <div className="setting-item">
            <button className="logout-button" onClick={handleLogout}>
              退出登录
            </button>
          </div>
        </div>

        <div className="settings-section">
          <h2>关于</h2>
          <div className="about-info">
            <p>这是一个演示 React 路由和认证系统的项目</p>
            <p>版本: 1.0.0</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;