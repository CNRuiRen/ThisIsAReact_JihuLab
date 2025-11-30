import { useState, useEffect } from 'react';
import './Analytics.module.css';

const Analytics = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    newRegistrations: 0,
    pageViews: 0
  });

  useEffect(() => {
    // 模拟获取统计数据
    const fetchStats = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStats({
        totalUsers: 1247,
        activeUsers: 892,
        newRegistrations: 45,
        pageViews: 12563
      });
    };

    fetchStats();
  }, []);

  return (
    <div className="analytics">
      <h1>数据分析</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>总用户数</h3>
          <div className="stat-number">{stats.totalUsers}</div>
          <div className="stat-trend">↑ 12% 较上月</div>
        </div>
        
        <div className="stat-card">
          <h3>活跃用户</h3>
          <div className="stat-number">{stats.activeUsers}</div>
          <div className="stat-trend">↑ 8% 较上月</div>
        </div>
        
        <div className="stat-card">
          <h3>新增注册</h3>
          <div className="stat-number">{stats.newRegistrations}</div>
          <div className="stat-trend">今日</div>
        </div>
        
        <div className="stat-card">
          <h3>页面浏览量</h3>
          <div className="stat-number">{stats.pageViews}</div>
          <div className="stat-trend">↑ 15% 较上月</div>
        </div>
      </div>

      <div className="charts-section">
        <h2>用户增长趋势</h2>
        <div className="chart-placeholder">
          <p>图表组件将在这里显示</p>
          <p>（这是一个演示页面）</p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;