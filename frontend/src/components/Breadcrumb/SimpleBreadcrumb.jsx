// src/components/Breadcrumb/SimpleBreadcrumb.jsx
import React from 'react';
import { Breadcrumb as AntBreadcrumb } from 'antd';
import { HomeOutlined } from '@ant-design/icons';
import { Link, useLocation } from 'react-router-dom';

// 路径到名称的映射
const pathToName = {
  '/': '首页',
  '/dashboard': '仪表板',
  '/profile': '个人资料',
  '/settings': '设置',
  '/admin': '管理后台',
  '/admin/users': '用户管理',
  '/admin/analytics': '数据分析',
  '/admin/settings': '系统设置',
  '/login': '登录',
  '/register': '注册',
};

const SimpleBreadcrumb = () => {
  const location = useLocation();
  
  // 根据当前路径生成面包屑
  const generateBreadcrumbs = () => {
    const items = [
      {
        title: (
          <Link to="/">
            <HomeOutlined />
            <span style={{ marginLeft: 4 }}>首页</span>
          </Link>
        ),
      }
    ];
    
    const pathSegments = location.pathname.split('/').filter(segment => segment);
    let currentPath = '';
    
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === pathSegments.length - 1;
      const title = pathToName[currentPath] || segment;
      
      items.push({
        title: isLast ? (
          <span>{title}</span>
        ) : (
          <Link to={currentPath}>{title}</Link>
        ),
      });
    });
    
    return items;
  };

  return (
    <AntBreadcrumb 
      style={{ margin: '16px 0' }}
      items={generateBreadcrumbs()}
    />
  );
};

export default SimpleBreadcrumb;