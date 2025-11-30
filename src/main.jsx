// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import App from './App';

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

import React from 'react';
import ReactDOM from 'react-dom/client';
import { AuthProvider } from './contexts/AuthContext';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// 简单的测试组件
const Home = () => (
  <div style={{ padding: '20px' }}>
    <h1>🏠 首页</h1>
    <p>这是一个简单的首页组件</p>
    <Link to="/login" style={{ color: 'blue', textDecoration: 'underline' }}>
      去登录页面
    </Link>
  </div>
);

const Login = () => (
  <div style={{ padding: '20px' }}>
    <h1>🔐 登录页</h1>
    <p>这是一个简单的登录页面</p>
    <Link to="/" style={{ color: 'blue', textDecoration: 'underline' }}>
      回首页
    </Link>
  </div>
);

const BasicApp = () => {
  console.log('BasicApp rendered - 基础应用已渲染');
  return (
    <AuthProvider>
      <Router>
        {/* 简单的导航 */}
        <nav style={{ 
          padding: '10px', 
          background: '#f0f0f0', 
          borderBottom: '1px solid #ccc' 
        }}>
          <Link 
            to="/" 
            style={{ 
              marginRight: '15px', 
              color: 'blue', 
              textDecoration: 'none' 
            }}
          >
            首页
          </Link>
          <Link 
            to="/login" 
            style={{ 
              color: 'blue', 
              textDecoration: 'none' 
            }}
          >
            登录
          </Link>
        </nav>
        
        {/* 路由配置 */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
console.log('开始渲染 React 应用...');

try {
  root.render(
    <React.StrictMode>
      <BasicApp />
    </React.StrictMode>
  );
  console.log('React 应用渲染成功！');
} catch (error) {
  console.error('渲染 React 应用时出错:', error);
}