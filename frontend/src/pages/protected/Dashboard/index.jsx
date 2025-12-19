import { Link } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import './Dashboard.module.css';
import React from 'react';
import { LaptopOutlined, NotificationOutlined, UserOutlined } from '@ant-design/icons';
import { Input, Layout, Menu, theme } from 'antd';
import SearchInMenuHeader from '../../..//components/layout/Header/SearchInMenuHeader';
import Breadcrumb from '../../../components/Breadcrumb';



const { Header, Content, Footer, Sider } = Layout;


const items2 = [UserOutlined, LaptopOutlined, NotificationOutlined].map((icon, index) => {
  const key = String(index + 1);
  return {
    key: `sub${key}`,
    icon: React.createElement(icon),
    label: `subnav ${key}`,
    children: Array.from({ length: 4 }).map((_, j) => {
      const subKey = index * 4 + j + 1;
      return {
        key: subKey,
        label: `option${subKey}`,
      };
    }),
  };
});


const Dashboard = () => {
  const { user } = useAuth();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout>
      <Header style={{ display: 'flex', alignItems: 'center' }}>
        <div className="demo-logo" />
        <SearchInMenuHeader />
        {/* <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['2']}
          items={items1}
          style={{ flex: 1, minWidth: 0 }}
        /> */}
      </Header>
      <div style={{ padding: '0 48px' }}>
        <Breadcrumb />
        {/* <Breadcrumb
          style={{ margin: '16px 0' }}
          items={[{ title: 'Home' }, { title: 'List' }, { title: 'App' }]}
        /> */}
        <Layout
          style={{ padding: '24px 0', background: colorBgContainer, borderRadius: borderRadiusLG }}
        >
          <Sider style={{ background: colorBgContainer }} width={200}>
            <Menu
              mode="inline"
              defaultSelectedKeys={['1']}
              defaultOpenKeys={['sub1']}
              style={{ height: '100%' }}
              items={items2}
            />
          </Sider>
          <Content style={{ padding: '0 24px', minHeight: 280 }}>Content</Content>
        </Layout>
      </div>
      <Footer style={{ textAlign: 'center' }}>
        Ant Design ©{new Date().getFullYear()} Created by Ant UED
      </Footer>
    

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

    </Layout>
  );
};

export default Dashboard;