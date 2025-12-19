// src/contexts/BreadcrumbContext.jsx
import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

// 定义 context 类型
const BreadcrumbContext = createContext(undefined);

export const BreadcrumbProvider = ({ children, initialItems = [{ title: '首页', path: '/' }] }) => {
  const [breadcrumbItems, setBreadcrumbItems] = useState(initialItems);

  const updateBreadcrumb = useCallback((items) => {
    setBreadcrumbItems(items);
  }, []);

  const addBreadcrumb = useCallback((item) => {
    setBreadcrumbItems(prev => {
      // 检查是否已存在相同路径的面包屑
      const exists = prev.find(b => b.path === item.path);
      if (exists) {
        // 如果存在，更新它
        return prev.map(b => b.path === item.path ? item : b);
      }
      // 否则添加到末尾
      return [...prev, item];
    });
  }, []);

  const removeBreadcrumb = useCallback((path) => {
    setBreadcrumbItems(prev => prev.filter(item => item.path !== path));
  }, []);

  const resetBreadcrumb = useCallback(() => {
    setBreadcrumbItems(initialItems);
  }, [initialItems]);

  // 使用 useMemo 避免不必要的重渲染
  const contextValue = useMemo(() => ({
    breadcrumbItems,
    updateBreadcrumb,
    addBreadcrumb,
    removeBreadcrumb,
    resetBreadcrumb
  }), [breadcrumbItems, updateBreadcrumb, addBreadcrumb, removeBreadcrumb, resetBreadcrumb]);

  return (
    <BreadcrumbContext.Provider value={contextValue}>
      {children}
    </BreadcrumbContext.Provider>
  );
};

// 自定义 Hook
export const useBreadcrumb = () => {
  const context = useContext(BreadcrumbContext);
  
  if (context === undefined) {
    throw new Error('useBreadcrumb must be used within a BreadcrumbProvider');
  }
  
  return context;
};

// 为了方便，也导出 Context 对象
export default BreadcrumbContext;