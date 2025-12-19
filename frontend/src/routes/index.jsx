import { Suspense } from 'react';
import { BrowserRouter as Router, useRoutes } from 'react-router-dom';
import { routes as routesConfig } from './router.config.jsx';
import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorBoundary from '../components/ui/ErrorBoundary';
import { BreadcrumbProvider } from '../contexts/BreadcrumbContext';

// 递归渲染路由
const renderRoutes = (routesConfig) => {
  return routesConfig.map((route) => {
    const {
      path,
      index,
      element,
      children,
      layout: Layout,
      isPublic = false,
      isProtected = false,
      requiredRoles = [],
      breadcrumb,
      title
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
    if (children && children.length > 0) {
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

const AppRoutes = () => {
  const renderedRoutes = renderRoutes(routesConfig);
  return useRoutes(renderedRoutes);
};

const RouterConfig = () => {
  return (
    <Router>
      <ErrorBoundary>
        <BreadcrumbProvider>
          <Suspense fallback={<LoadingSpinner />}>
            <AppRoutes />
          </Suspense>
        </BreadcrumbProvider>
      </ErrorBoundary>
    </Router>
  );
};

export default RouterConfig;