import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.tsx'
import DeskTop from './DeskTop.tsx'

// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     {/* <App /> */}
//     <DeskTop />   
//   </StrictMode>,
// )

// 获取根元素
const container = document.getElementById('root');

// 类型安全检查
if (!container) {
  throw new Error('找不到 #root 元素');
}

// 创建根节点并渲染
const root = createRoot(container);
root.render(
    <StrictMode>
    {/* <App /> */}
    <DeskTop />   
  </StrictMode>,
)
