import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 初始化：从 localStorage 恢复用户状态
  useEffect(() => {
    const initAuth = () => {
      try {
        const savedUser = localStorage.getItem('user');
        console.log('从 localStorage 读取用户:', savedUser);
        
        if (savedUser) {
          const parsedUser = JSON.parse(savedUser);
          // 可以添加过期时间检查
          setUser(parsedUser);
        }
      } catch (error) {
        console.error('解析用户数据失败:', error);
        clearAllAuthData(); // 解析失败时清除数据
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  // 清除所有认证数据的函数
  const clearAllAuthData = () => {
    console.log('清除所有认证数据');
    
    // 清除 localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('token'); // 如果有 token
    
    // 清除 sessionStorage
    sessionStorage.clear();
    
    // 清除状态
    setUser(null);
  };

  // 登录函数
  const login = async (email, password) => {
    setLoading(true);
    try {
      // 模拟 API 调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockUser = {
        id: 1,
        email: email,
        name: email.split('@')[0],
        role: email.includes('admin') ? 'admin' : 'user',
        avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}`,
        createdAt: new Date().toISOString(),
        // 添加过期时间（可选）
        expiresAt: Date.now() + (24 * 60 * 60 * 1000), // 24小时后过期
      };
      
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      console.log('用户登录成功:', mockUser.email);
      return mockUser;
    } catch (error) {
      throw new Error('登录失败: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // 增强的登出函数
  const logout = () => {
    console.log('开始执行登出');
    
    // 清除所有数据
    clearAllAuthData();
    
    console.log('登出完成，当前用户状态:', { user });
    
    // 返回 Promise 以便在登出完成后执行其他操作
    return Promise.resolve();
  };

  // 检查用户是否过期（可选功能）
  const checkUserExpired = () => {
    if (user?.expiresAt && Date.now() > user.expiresAt) {
      console.log('用户会话已过期，自动登出');
      logout();
      return true;
    }
    return false;
  };

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user && !checkUserExpired(), // 检查是否过期
    isAdmin: user?.role === 'admin',
    clearAllAuthData, // 暴露清除函数
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};