export const ROUTES = {
  PUBLIC: {
    DESK: '/home',
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    NOT_FOUND: '*',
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
  [ROUTES.PUBLIC.DESK]: '首页（未登录）',
  [ROUTES.PUBLIC.HOME]: '首页',
  [ROUTES.PUBLIC.LOGIN]: '登录',
  [ROUTES.PUBLIC.REGISTER]: '注册',
  [ROUTES.PROTECTED.DASHBOARD]: '仪表板',
  [ROUTES.PROTECTED.PROFILE]: '个人资料',
  [ROUTES.PROTECTED.SETTINGS]: '设置',
  [ROUTES.ADMIN.USERS]: '用户管理',
  [ROUTES.ADMIN.ANALYTICS]: '数据分析',
  [ROUTES.ADMIN.SETTINGS]: '系统设置',
};