import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from '../components/layout/AdminSidebar';
import AdminHeader from '../components/layout/AdminHeader';
import { BaseComponentProps } from '../types/common';

const AdminLayout: React.FC<BaseComponentProps> = ({ children }) => {
  return (
    <div className="admin-layout">
      <AdminHeader />
      <div className="admin-content">
        <AdminSidebar />
        <main className="admin-main">
          <Outlet />
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;