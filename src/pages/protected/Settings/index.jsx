import { useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useTranslation } from '../../../hooks/useTranslation';
import { LANGUAGES } from '../../../locales/constants';
// import './Settings.module.css';
import { useNavigate } from 'react-router-dom'; // 添加导航

const Settings = () => {
  const { user, logout } = useAuth();
  const { t, language, changeLanguage } = useTranslation();
  const navigate = useNavigate(); // 使用 useNavigate
  const [settings, setSettings] = useState({
    notifications: true,
    theme: 'light',
  });

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleLogout = () => {
    if (window.confirm(t('common.confirm') + ' ' + t('navigation.logout') + '?')) {
      logout();

      // 添加一点延迟确保状态已更新
      setTimeout(() => {
        // 跳转到登录页
        navigate('/login', { replace: true });
        
        // 可选：强制刷新页面
        // window.location.href = '/login';
      }, 100);
    }
  };

  const handleLanguageChange = (newLanguage) => {
    changeLanguage(newLanguage);
  };

  return (
    <div className="settings">
      <h1>{t('settings.title')}</h1>
      
      <div className="settings-sections">
        <div className="settings-section">
          <h2>{t('settings.preferences')}</h2>
          
          <div className="setting-item">
            <label>{t('settings.notifications')}</label>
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
            <label>{t('settings.theme')}</label>
            <select 
              value={settings.theme}
              onChange={(e) => handleSettingChange('theme', e.target.value)}
            >
              <option value="light">{t('settings.light')}</option>
              <option value="dark">{t('settings.dark')}</option>
              <option value="auto">{t('settings.auto')}</option>
            </select>
          </div>
          
          <div className="setting-item">
            <label>{t('settings.language')}</label>
            <select 
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
            >
              <option value={LANGUAGES.ZH_CN}>简体中文</option>
              <option value={LANGUAGES.EN_US}>English</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h2>{t('settings.account')}</h2>
          
          <div className="setting-item">
            <label>{t('settings.currentUser')}</label>
            <span>{user?.name} ({user?.email})</span>
          </div>
          
          <div className="setting-item">
            <label>{t('settings.userRole')}</label>
            <span className={`role-badge role-${user?.role}`}>
              {user?.role === 'admin' ? t('userManagement.admin') : t('userManagement.user')}
            </span>
          </div>
          
          <div className="setting-item">
            <button className="logout-button" onClick={handleLogout}>
              {t('navigation.logout')}
            </button>
          </div>
        </div>

        <div className="settings-section">
          <h2>{t('settings.about')}</h2>
          <div className="about-info">
            <p>React Router Multi-language Demo</p>
            <p>{t('settings.version')}: 1.0.0</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;