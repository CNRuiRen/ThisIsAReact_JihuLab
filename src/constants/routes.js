// # 路由常量管理
export const ROUTES = {
  PUBLIC: {
    HOME: '/',
    ABOUT: '/about',
    LOGIN: '/login',
    REGISTER: '/register',
  },
  PROTECTED: {
    DASHBOARD: '/dashboard',
    PROFILE: '/profile',
    SETTINGS: '/settings',
  },
  ADMIN: {
    BASE: '/admin',
    USERS: '/admin/users',
    ANALYTICS: '/admin/analytics',
    SETTINGS: '/admin/settings',
  },
};

export const routeTitles = {
  [ROUTES.PUBLIC.HOME]: '首页',
  [ROUTES.PUBLIC.ABOUT]: '关于我们',
  
  [ROUTES.PUBLIC.LOGIN]: '登录',
  [ROUTES.PROTECTED.DASHBOARD]: '仪表板',
  [ROUTES.ADMIN.USERS]: '用户管理',
};