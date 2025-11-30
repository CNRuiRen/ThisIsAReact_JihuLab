// 布局组件（TypeScript版本）

import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Sidebar from '../components/layout/Sidebar';
import { BaseComponentProps } from '../types/common';

const MainLayout: React.FC<BaseComponentProps> = ({ children }) => {
  return (
    <div className="main-layout">
      <Header />
      <div className="layout-content">
        <Sidebar />
        <main className="main-content">
          <Outlet />
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;