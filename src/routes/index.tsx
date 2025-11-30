// 主路由组件（TypeScript版本）

import React, { Suspense } from 'react';
import { BrowserRouter as Router, useRoutes } from 'react-router-dom';
import { routes as routesConfig } from './router.config';
import { RouteConfig } from '../types/routes';
import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorBoundary from '../components/ui/ErrorBoundary';

// 递归渲染路由
const renderRoutes = (routesConfig: RouteConfig[]): any[] => {
  return routesConfig.map((route) => {
    const {
      path,
      index,
      element,
      children,
      layout: Layout,
      isPublic,
      isProtected,
      requiredRoles,
    } = route;

    let routeElement = element;

    // 处理路由保护
    if (isProtected && routeElement) {
      routeElement = (
        <ProtectedRoute requiredRoles={requiredRoles}>
          {routeElement}
        </ProtectedRoute>
      );
    } else if (isPublic && routeElement) {
      routeElement = <PublicRoute>{routeElement}</PublicRoute>;
    }

    // 应用布局
    if (Layout && routeElement) {
      routeElement = <Layout>{routeElement}</Layout>;
    }

    // 处理嵌套路由
    if (children) {
      const childRoutes = renderRoutes(children);
      return {
        path,
        element: routeElement,
        children: childRoutes,
      };
    }

    return {
      index,
      path,
      element: routeElement,
    };
  });
};

const AppRoutes: React.FC = () => {
  const renderedRoutes = renderRoutes(routesConfig);
  return useRoutes(renderedRoutes);
};

const RouterConfig: React.FC = () => {
  return (
    <Router>
      <ErrorBoundary>
        <Suspense fallback={<LoadingSpinner />}>
          <AppRoutes />
        </Suspense>
      </ErrorBoundary>
    </Router>
  );
};

export default RouterConfig;