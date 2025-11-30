
// 路由常量定义

export const ROUTES = {
  PUBLIC: {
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
} as const;

export const routeTitles: Record<string, string> = {
  [ROUTES.PUBLIC.HOME]: '首页',
  [ROUTES.PUBLIC.LOGIN]: '登录',
  [ROUTES.PROTECTED.DASHBOARD]: '仪表板',
  [ROUTES.ADMIN.USERS]: '用户管理',
};