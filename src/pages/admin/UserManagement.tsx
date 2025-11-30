import React, { useState, useEffect } from 'react';
import { User } from '../../types/auth';

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // 模拟获取用户数据
    const fetchUsers = async () => {
      setLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockUsers: User[] = [
          { 
            id: 1, 
            name: '用户1', 
            email: 'user1@example.com', 
            role: 'user',
            createdAt: new Date().toISOString(),
          },
          { 
            id: 2, 
            name: '用户2', 
            email: 'user2@example.com', 
            role: 'admin',
            createdAt: new Date().toISOString(),
          },
        ];
        setUsers(mockUsers);
      } catch (error) {
        console.error('Failed to fetch users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <div>加载中...</div>;
  }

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
            <th>注册时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <span className={`role-badge role-${user.role}`}>
                  {user.role}
                </span>
              </td>
              <td>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}</td>
              <td>
                <button className="btn-edit">编辑</button>
                <button className="btn-delete">删除</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserManagement;