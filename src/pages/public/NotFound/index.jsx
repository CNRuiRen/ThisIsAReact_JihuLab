// import { Link } from 'react-router-dom';

import React from 'react';
import { Button, Result } from 'antd';
const NotFound = () => (
  <Result
    status="404"
    title="404"
    subTitle="Sorry, the page you visited does not exist."
    extra={<Button type="primary" onClick={() => window.location.href = '/'}>Back Home</Button>}
  />
);
export default NotFound;



// const NotFound = () => {
//   return (
//     <div className="not-found">
//       <h1>404 - 页面未找到</h1>
//       <p>抱歉，您访问的页面不存在。</p>
//       <Link to="/">返回首页</Link>
//     </div>
//   );
// };

// export default NotFound;