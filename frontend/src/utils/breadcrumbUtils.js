// src/utils/breadcrumbUtils.js
/**
 * 根据当前路径获取面包屑数据
 * @param {string} pathname 当前路径
 * @param {Array} routes 路由配置
 * @returns {Array} 面包屑数组
 */
export const getBreadcrumbData = (pathname, routes) => {
  const breadcrumbItems = [{ title: '首页', path: '/' }];
  
  // 递归查找匹配的路由
  const findMatchedRoutes = (routeList, parentPath = '', parentBreadcrumb = []) => {
    for (const route of routeList) {
      // 构建完整路径
      let fullPath = route.path || '';
      if (parentPath && route.path) {
        if (parentPath.endsWith('/') && route.path.startsWith('/')) {
          fullPath = parentPath + route.path.slice(1);
        } else if (!parentPath.endsWith('/') && !route.path.startsWith('/')) {
          fullPath = parentPath + '/' + route.path;
        } else {
          fullPath = parentPath + route.path;
        }
        fullPath = fullPath.replace(/\/+/g, '/');
      }
      
      // 检查是否匹配
      const isMatch = 
        (route.index && pathname === parentPath) ||
        (fullPath && matchPath(fullPath, pathname));
      
      if (isMatch && route.breadcrumb) {
        const currentBreadcrumb = [
          ...parentBreadcrumb,
          { title: route.breadcrumb, path: fullPath || parentPath }
        ];
        
        // 如果还有子路由，继续查找
        if (route.children) {
          const childResult = findMatchedRoutes(route.children, fullPath, currentBreadcrumb);
          if (childResult) return childResult;
        }
        
        return currentBreadcrumb;
      }
      
      // 递归查找子路由
      if (route.children) {
        const result = findMatchedRoutes(
          route.children, 
          fullPath || parentPath, 
          route.breadcrumb ? [...parentBreadcrumb, { title: route.breadcrumb, path: fullPath || parentPath }] : parentBreadcrumb
        );
        if (result) return result;
      }
    }
    return null;
  };
  
  // 查找匹配的面包屑
  const matchedBreadcrumbs = findMatchedRoutes(routes);
  if (matchedBreadcrumbs) {
    // 合并面包屑，去重
    matchedBreadcrumbs.forEach(item => {
      if (!breadcrumbItems.find(b => b.path === item.path)) {
        breadcrumbItems.push(item);
      }
    });
  }
  
  return breadcrumbItems;
};

// 简单的路径匹配函数
const matchPath = (pattern, path) => {
  if (pattern === path) return true;
  if (pattern === '*') return true;
  
  const patternParts = pattern.split('/').filter(Boolean);
  const pathParts = path.split('/').filter(Boolean);
  
  if (patternParts.length !== pathParts.length) return false;
  
  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i].startsWith(':')) continue;
    if (patternParts[i] !== pathParts[i]) return false;
  }
  
  return true;
};