import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaHome, 
  FaCamera, 
  FaSearch, 
  FaRobot, 
  FaChartLine, 
  FaHistory,
  FaQuestionCircle,
  FaLeaf
} from 'react-icons/fa';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { path: '/', icon: <FaHome />, label: 'Dashboard' },
    { path: '/upload', icon: <FaCamera />, label: 'Upload Photo' },
    { path: '/detection', icon: <FaSearch />, label: 'Disease Detection' },
    { path: '/chat', icon: <FaRobot />, label: 'AI Assistant' },
    { path: '/analytics', icon: <FaChartLine />, label: 'Analytics' },
    { path: '/history', icon: <FaHistory />, label: 'History' },
    // { path: '/guide', icon: <FaQuestionCircle />, label: 'Guide' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <FaLeaf className="logo-icon" />
          <h2>Chili AI Yeah</h2>
        </div>
        <p className="tagline">Smart Plant Health Detection</p>
      </div>
      
      <div className="sidebar-menu">
        {menuItems.map((item) => (
          <Link 
            to={item.path} 
            key={item.label}
            className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
      
      <div className="sidebar-footer">
        <div className="progress-card">
          <h4>Scan Progress</h4>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '78%' }}></div>
          </div>
          <p>42 plants scanned this month</p>
        </div>
        
        <div className="quick-actions">
          <h4>Quick Actions</h4>
          <button className="quick-action-btn">
            <FaCamera /> New Scan
          </button>
          <button className="quick-action-btn">
            <FaRobot /> Ask AI
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
