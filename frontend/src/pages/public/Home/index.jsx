// import { Link } from 'react-router-dom';
// import { useAuth } from '../../../contexts/AuthContext';
// import './Home.module.css';

// const Home = () => {
//   const { isAuthenticated, user } = useAuth();

//   return (
//     <div className="home">
//       <div className="hero-section">
//         <h1>欢迎来到我们的应用</h1>
//         <p>这是一个演示 React 路由和认证系统的项目</p>
        
//         {isAuthenticated ? (
//           <div className="user-welcome">
//             <p>欢迎回来, <strong>{user.name}</strong>!</p>
//             <Link to="/dashboard" className="cta-button">进入控制台</Link>
//           </div>
//         ) : (
//           <div className="auth-actions">
//             <Link to="/login" className="cta-button primary">登录</Link>
//             <Link to="/register" className="cta-button secondary">注册</Link>
//           </div>
//         )}
//       </div>

//       <div className="features">
//         <h2>功能特性</h2>
//         <div className="feature-grid">
//           <div className="feature-card">
//             <h3>🔐 用户认证</h3>
//             <p>完整的登录、注册和权限管理系统</p>
//           </div>
//           <div className="feature-card">
//             <h3>🚦 路由保护</h3>
//             <p>基于角色的路由守卫和权限控制</p>
//           </div>
//           <div className="feature-card">
//             <h3>📱 响应式设计</h3>
//             <p>适配各种设备的用户界面</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;


import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>欢迎来到首页</h1>
      <p>这是一个测试页面</p>
      <div style={{ marginTop: '2rem' }}>
        <Link to="/login" style={{ marginRight: '1rem' }}>登录</Link>
        <Link to="/register">注册</Link>
        <Link to="/dashboard" style={{ marginLeft: '1rem' }}>仪表板</Link>
      </div>
    </div>
  );
};

export default Home;