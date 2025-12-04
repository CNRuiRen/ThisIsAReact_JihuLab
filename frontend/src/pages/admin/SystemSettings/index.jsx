import { useState } from 'react';
import './SystemSettings.module.css';

const SystemSettings = () => {
  const [settings, setSettings] = useState({
    siteName: '我的应用',
    siteDescription: '一个优秀的 React 应用',
    maintenanceMode: false,
    userRegistration: true,
    maxFileSize: 10
  });

  const handleSave = () => {
    // 模拟保存设置
    alert('系统设置已保存（演示功能）');
  };

  const handleReset = () => {
    if (window.confirm('确定要重置所有设置吗？')) {
      setSettings({
        siteName: '我的应用',
        siteDescription: '一个优秀的 React 应用',
        maintenanceMode: false,
        userRegistration: true,
        maxFileSize: 10
      });
    }
  };

  const handleChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="system-settings">
      <h1>系统设置</h1>
      
      <div className="settings-form">
        <div className="form-section">
          <h2>基本设置</h2>
          
          <div className="form-group">
            <label>网站名称</label>
            <input
              type="text"
              value={settings.siteName}
              onChange={(e) => handleChange('siteName', e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label>网站描述</label>
            <textarea
              value={settings.siteDescription}
              onChange={(e) => handleChange('siteDescription', e.target.value)}
              rows="3"
            />
          </div>
        </div>

        <div className="form-section">
          <h2>功能设置</h2>
          
          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={settings.maintenanceMode}
                onChange={(e) => handleChange('maintenanceMode', e.target.checked)}
              />
              维护模式
            </label>
            <span className="help-text">启用后普通用户将无法访问网站</span>
          </div>
          
          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={settings.userRegistration}
                onChange={(e) => handleChange('userRegistration', e.target.checked)}
              />
              允许用户注册
            </label>
          </div>
          
          <div className="form-group">
            <label>最大文件上传大小 (MB)</label>
            <input
              type="number"
              value={settings.maxFileSize}
              onChange={(e) => handleChange('maxFileSize', parseInt(e.target.value))}
              min="1"
              max="100"
            />
          </div>
        </div>

        <div className="form-actions">
          <button className="save-button" onClick={handleSave}>
            保存设置
          </button>
          <button className="reset-button" onClick={handleReset}>
            重置
          </button>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;