// src/components/Breadcrumb/index.jsx
import React from 'react';
import { Breadcrumb as AntBreadcrumb } from 'antd';
import { HomeOutlined } from '@ant-design/icons';
import { Link, useLocation } from 'react-router-dom';
import { routes } from '../../routes/router.config';
import { getBreadcrumbData } from '../../utils/breadcrumbUtils';

const Breadcrumb = () => {
  const location = useLocation();
  const breadcrumbItems = getBreadcrumbData(location.pathname, routes);

  const items = breadcrumbItems.map((item, index) => {
    const isLast = index === breadcrumbItems.length - 1;
    const isHome = item.path === '/';
    
    return {
      title: isLast ? (
        <span>{item.title}</span>
      ) : (
        <Link to={item.path}>
          {isHome ? <HomeOutlined /> : null}
          {isHome ? <span style={{ marginLeft: 4 }}>{item.title}</span> : item.title}
        </Link>
      ),
    };
  });

  return (
    <AntBreadcrumb 
      style={{ 
        margin: '16px 0', 
        padding: '8px 16px',
        backgroundColor: '#fafafa',
        borderRadius: '4px'
      }}
      items={items}
    />
  );
};

export default Breadcrumb;