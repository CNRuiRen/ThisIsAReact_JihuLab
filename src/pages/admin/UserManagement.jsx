import { useState, useEffect } from 'react';

const UserManagement = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // 模拟获取用户数据
    setUsers([
      { id: 1, name: '用户1', email: 'user1@example.com', role: 'user' },
      { id: 2, name: '用户2', email: 'user2@example.com', role: 'admin' },
    ]);
  }, []);

  return (
    <div className="user-management">
      <h1>用户管理</h1>
      <table className="users-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>姓名</th>
            <th>邮箱</th>
            <th>角色</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>
                <button>编辑</button>
                <button>删除</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserManagement;