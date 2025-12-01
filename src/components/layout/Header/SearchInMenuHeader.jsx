// import { useState } from 'react';
import { Layout, Menu, Input, Button, Space, Avatar, Dropdown, Badge } from 'antd';
import { 
  SearchOutlined, 
  BellOutlined, 
  PlusOutlined,
  DownOutlined 
} from '@ant-design/icons';
import { useAuth } from '../../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../utils/constants';

const { Header: AntHeader } = Layout;
const { Search } = Input;


const SearchInMenuHeader = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // 左侧菜单项
  const leftMenuItems = [
    {
      key: 'home',
      label: '首页',
      onClick: () => navigate('/'),
    },
    {
      key: 'dashboard',
      label: '仪表板',
      onClick: () => navigate('/dashboard'),
    },
    {
      key: 'apps',
      label: '应用中心',
      onClick: () => navigate('/apps'),
    },
    {
      key: 'docs',
      label: '文档',
      onClick: () => navigate('/docs'),
    },
  ];

  // 用户下拉菜单
  const userDropdownItems = isAuthenticated
    ? [
        {
          key: 'profile',
          label: '个人资料',
          onClick: () => navigate('/profile'),
        },
        {
          key: 'settings',
          label: '设置',
          onClick: () => navigate('/settings'),
        },
        {
          type: 'divider',
        },
        {
          key: 'logout',
          label: '退出登录',
          onClick: () => {
            // logout logic
            navigate('/login');
          },
        },
      ]
    : [
        {
          key: 'login',
          label: '登录',
          onClick: () => navigate(ROUTES.PUBLIC.LOGIN),
        },
        {
          key: 'register',
          label: '注册',
          onClick: () => navigate(ROUTES.PUBLIC.REGISTER),
        },
      ];

  return (
    <AntHeader style={{ 
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      background: '#001529',
    }}>
      {/* Logo */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        marginRight: '32px',
        cursor: 'pointer'
      }} onClick={() => navigate('/')}>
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
        <span style={{ fontSize: '18px', fontWeight: '600', color: 'white' }}>
          React Admin
        </span>
      </div>

      {/* 左侧菜单 */}
      <Menu
        theme="dark"
        mode="horizontal"
        items={leftMenuItems}
        style={{ 
          flex: 1,
          minWidth: 0,
          borderBottom: 'none',
          background: 'transparent'
        }}
      />

      {/* 搜索框 */}
      <div style={{ margin: '0 24px', width: '300px' }}>
        <Search
          placeholder="搜索内容..."
          onSearch={(value) => console.log('搜索:', value)}
          size="middle"
          prefix={<SearchOutlined />}
          allowClear
        />
      </div>

      {/* 右侧按钮区域 */}
      <Space>
        <Button 
          type="primary" 
          icon={<PlusOutlined />}
          onClick={() => navigate('/create')}
        >
          新建
        </Button>
        
        <Badge count={3} size="small">
          <Button
            type="text"
            icon={<BellOutlined />}
            shape="circle"
            onClick={() => navigate('/notifications')}
            style={{ color: 'white' }}
          />
        </Badge>
        
        <Dropdown menu={{ items: userDropdownItems }}>
          <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', color: 'white' }}>
            <Avatar 
              size="small" 
              src={user?.avatar}
              style={{ marginRight: '8px' }}
            >
              {isAuthenticated ? user?.name?.[0]?.toUpperCase() : 'U'}
            </Avatar>
            <span style={{ marginRight: '4px' }}>
              {isAuthenticated ? user?.name : '未登录'}
            </span>
            <DownOutlined />
          </div>
        </Dropdown>
      </Space>
    </AntHeader>
  );
};

export default SearchInMenuHeader;