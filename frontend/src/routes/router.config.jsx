import { lazy } from 'react';
import { ROUTES } from '../utils/constants';

// 布局组件懒加载
const MainLayout = lazy(() => import('../layouts/MainLayout'));
const AuthLayout = lazy(() => import('../layouts/AuthLayout'));
const AdminLayout = lazy(() => import('../layouts/AdminLayout'));

// 公共页面懒加载
const Home = lazy(() => import('../pages/public/Home'));
const Login = lazy(() => import('../pages/public/Login'));
const Register = lazy(() => import('../pages/public/Register'));
const NotFound = lazy(() => import('../pages/public/NotFound'));

// 受保护页面懒加载
const Dashboard = lazy(() => import('../pages/protected/Dashboard'));
const Profile = lazy(() => import('../pages/protected/Profile'));
const Settings = lazy(() => import('../pages/protected/Settings'));

// 管理页面懒加载
const UserManagement = lazy(() => import('../pages/admin/UserManagement'));
const Analytics = lazy(() => import('../pages/admin/Analytics'));
const SystemSettings = lazy(() => import('../pages/admin/SystemSettings'));

export const routes = [
  // 公开路由 - 认证布局
  {
    path: ROUTES.PUBLIC.HOME,   // 测试
    element: <Home />,
    isPublic: true,
    title: '首页',
    breadcrumb: '首页',
  },
  {
    path: ROUTES.PUBLIC.LOGIN,
    element: <Login />,
    layout: AuthLayout,
    isPublic: true,
    title: '登录',
    breadcrumb: '登录',
  },
  {
    path: ROUTES.PUBLIC.REGISTER,
    element: <Register />,
    layout: AuthLayout,
    isPublic: true,
    title: '注册',
    breadcrumb: '注册',
  },

  // 主应用嵌套路由 - 主布局
  {
    path: ROUTES.PUBLIC.HOME,
    layout: MainLayout,
    isProtected: true,
    children: [
      {
        index: true,
        element: <Home />,
        title: '首页',
        breadcrumb: '首页',
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
        title: '仪表板',
        breadcrumb: '仪表板',
      },
      {
        path: 'profile',
        element: <Profile />,
        title: '个人资料',
        breadcrumb: '个人资料',
      },
      {
        path: 'settings',
        element: <Settings />,
        title: '设置',
        breadcrumb: '设置',
      },
    ],
  },

  // 管理后台嵌套路由 - 管理布局
  {
    path: ROUTES.ADMIN.BASE,
    layout: AdminLayout,
    isProtected: true,
    requiredRoles: ['admin'],
    children: [
      {
        index: true,
        element: <UserManagement />,
        title: '用户管理',
      },
      {
        path: 'users',
        element: <UserManagement />,
        title: '用户管理',
      },
      {
        path: 'analytics',
        element: <Analytics />,
        title: '数据分析',
      },
      {
        path: 'settings',
        element: <SystemSettings />,
        title: '系统设置',
      },
    ],
  },

  // 404页面
  {
    path: ROUTES.PUBLIC.NOT_FOUND,
    element: <NotFound />,
    isPublic: true,
    title: '页面未找到',
  },
];