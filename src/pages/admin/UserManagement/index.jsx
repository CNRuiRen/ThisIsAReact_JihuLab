import { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
// import './UserManagement.module.css';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    // 模拟获取用户数据
    const fetchUsers = async () => {
      setLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockUsers = [
          { 
            id: 1, 
            name: '普通用户', 
            email: 'user@example.com', 
            role: 'user',
            createdAt: new Date().toISOString(),
          },
          { 
            id: 2, 
            name: '管理员', 
            email: 'admin@example.com', 
            role: 'admin',
            createdAt: new Date().toISOString(),
          },
          { 
            id: 3, 
            name: '测试用户', 
            email: 'test@example.com', 
            role: 'user',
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
    return <div className="loading">加载中...</div>;
  }

  return (
    <div className="user-management">
      <div className="page-header">
        <h1>用户管理</h1>
        <p>当前登录用户: {currentUser?.name} ({currentUser?.email})</p>
      </div>
      
      <div className="users-table-container">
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
    </div>
  );
};

export default UserManagement;