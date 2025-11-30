import { ReactNode, LazyExoticComponent, ComponentType } from 'react';
import { UserRole } from './common';

export interface RouteConfig {
  path: string;
  index?: boolean;
  element?: ReactNode;
  component?: LazyExoticComponent<ComponentType<any>>;
  layout?: LazyExoticComponent<ComponentType<any>>;
  isPublic?: boolean;
  isProtected?: boolean;
  requiredRoles?: UserRole[];
  children?: RouteConfig[];
  title?: string;
  icon?: string;
}

export interface ProtectedRouteProps {
  children: ReactNode;
  requiredRoles?: UserRole[];
}

export interface PublicRouteProps {
  children: ReactNode;
  redirectTo?: string;
}