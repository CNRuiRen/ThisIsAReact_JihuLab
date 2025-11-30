export interface BaseComponentProps {
  children?: React.ReactNode;
  className?: string;
}

export interface ApiResponse<T = any> {
  data: T;
  message: string;
  success: boolean;
}

export type UserRole = 'admin' | 'user' | 'moderator';