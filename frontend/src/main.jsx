import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));

try {
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log('✅ 真实 App 组件渲染成功');
} catch (error) {
  console.error('❌ 真实 App 组件渲染失败:', error);
}