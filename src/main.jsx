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

// 最简单的测试组件
const TestApp = () => {
  console.log('TestApp rendered');
  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f0f0' }}>
      <h1>Hello React!</h1>
      <p>如果看到这个页面，说明 React 基础渲染正常</p>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
console.log('Starting React app...');

try {
  root.render(
    <React.StrictMode>
      <TestApp />
    </React.StrictMode>
  );
  console.log('React app rendered successfully');
} catch (error) {
  console.error('Error rendering React app:', error);
}