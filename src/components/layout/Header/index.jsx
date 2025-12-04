import { useState } from 'react';
import { 
  Layout, 
  Input, 
  Button, 
  Dropdown, 
  Badge, 
  Avatar, 
  Menu,
  Space,
  Tooltip,
  Divider
} from 'antd';
import { 
  SearchOutlined, 
  BellOutlined, 
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  DashboardOutlined,
  ProfileOutlined,
  CrownOutlined
} from '@ant-design/icons';
import { useAuth } from '../../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import AvatarWithBadge from '../../ui/AvatarWithBadge';

const { Header: AntHeader } = Layout;
const { Search } = Input;

const AppHeader = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = (value) => {
    console.log('搜索:', value);
    if (value.trim()) {
      // 这里可以添加搜索逻辑
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  // 用户下拉菜单
  const userMenu = (
    <Menu
      items={[
        {
          key: 'user-info',
          label: (
            <div style={{ padding: '12px', minWidth: '200px' }}>
              <Space direction="vertical" align="center" style={{ width: '100%' }}>
                <AvatarWithBadge user={user} size="large" />
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontWeight: 'bold', marginTop: '8px' }}>{user?.name}</div>
                  <div style={{ color: '#666', fontSize: '12px' }}>{user?.email}</div>
                  <div style={{ marginTop: '4px' }}>
                    <Badge 
                      status={user?.role === 'admin' ? 'success' : 'default'}
                      text={user?.role === 'admin' ? '管理员' : '用户'}
                    />
                  </div>
                </div>
              </Space>
            </div>
          ),
          disabled: true,
        },
        {
          type: 'divider',
        },
        {
          key: 'dashboard',
          icon: <DashboardOutlined />,
          label: '仪表板',
          onClick: () => navigate('/dashboard'),
        },
        {
          key: 'profile',
          icon: <ProfileOutlined />,
          label: '个人资料',
          onClick: () => navigate('/profile'),
        },
        {
          key: 'settings',
          icon: <SettingOutlined />,
          label: '设置',
          onClick: () => navigate('/settings'),
        },
        ...(user?.role === 'admin' ? [{
          key: 'admin',
          icon: <CrownOutlined />,
          label: '管理后台',
          onClick: () => navigate('/admin'),
        }] : []),
        {
          type: 'divider',
        },
        {
          key: 'logout',
          icon: <LogoutOutlined />,
          label: '退出登录',
          danger: true,
          onClick: handleLogout,
        },
      ]}
    />
  );

  return (
    <AntHeader className="app-header" style={{ 
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      background: 'white',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
    }}>
      {/* 左侧 Logo */}
      <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => navigate('/')}>
        <div style={{ 
          width: 32, 
          height: 32, 
          background: '#1890ff', 
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 12
        }}>
          <span style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>R</span>
        </div>
        <span style={{ fontSize: '18px', fontWeight: '600', color: '#1890ff' }}>
          React Admin
        </span>
      </div>

      {/* 中间搜索框 */}
      <div style={{ flex: 1, maxWidth: '600px', margin: '0 24px' }}>
        <Search
          placeholder="搜索用户、内容、文档..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onSearch={handleSearch}
          size="middle"
          style={{ width: '100%' }}
          allowClear
        />
      </div>

      {/* 右侧操作区 */}
      <Space size="middle" align="center">
        {isAuthenticated ? (
          <>
            {/* 通知按钮 */}
            <Tooltip title="通知">
              <Badge count={3} size="small">
                <Button
                  type="text"
                  icon={<BellOutlined style={{ fontSize: '18px' }} />}
                  shape="circle"
                  onClick={() => console.log('打开通知')}
                />
              </Badge>
            </Tooltip>

            {/* 用户头像和下拉菜单 */}
            <Dropdown overlay={userMenu} trigger={['click']} placement="bottomRight">
              <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', padding: '4px 8px', borderRadius: '6px' }}>
                <AvatarWithBadge user={user} size="default" />
                <span style={{ marginLeft: '8px', fontWeight: '500' }}>{user?.name}</span>
              </div>
            </Dropdown>
          </>
        ) : (
          <>
            <Button type="text" onClick={() => navigate('/login')}>
              登录
            </Button>
            <Button type="primary" onClick={() => navigate('/register')}>
              注册
            </Button>
          </>
        )}
      </Space>
    </AntHeader>
  );
};

export default AppHeader;