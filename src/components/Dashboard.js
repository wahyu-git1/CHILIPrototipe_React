import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaCamera, 
  FaRobot, 
  FaChartLine, 
  FaHistory, 
  FaExclamationTriangle,
  FaCheckCircle,
  FaThermometerHalf,
  FaTint
} from 'react-icons/fa';
import './Dashboard.css';


const Dashboard = ({ language, diseaseHistory, addToDiseaseHistory }) => {
  const [selectedPlant, setSelectedPlant] = useState('Chili');
  
  const plants = ['Chili', 'Tomato', 'Bell Pepper', 'Eggplant'];
  const stats = [
    { label: 'Plants Scanned', value: '142', icon: <FaCamera />, color: '#4cc9f0' },
    { label: 'Diseases Detected', value: '23', icon: <FaExclamationTriangle />, color: '#f72585' },
    { label: 'Healthy Plants', value: '119', icon: <FaCheckCircle />, color: '#4caf50' },
    { label: 'AI Consultations', value: '89', icon: <FaRobot />, color: '#7209b7' },
  ];
  const recentActivities = [
    { time: '10 min ago', action: 'Anthracnose detected', plant: 'Chili Plant #23', severity: 'High' },
    { time: '45 min ago', action: 'AI consultation completed', plant: 'Chili Plant #18', severity: null },
    { time: '2 hours ago', action: 'Powdery mildew detected', plant: 'Tomato Plant #7', severity: 'Medium' },
    { time: '5 hours ago', action: 'Healthy scan', plant: 'Bell Pepper #12', severity: null },
  ];

    const quickScan = () => {
    // Simulate disease detection
    const mockDisease = {
      name: 'Anthracnose',
      accuracy: '92.5%',
      plant: 'Chili',
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };

    addToDiseaseHistory(mockDisease);
    alert('Scan complete! Disease detected: Anthracnose (92.5% accuracy)');
  };

  return (
    <div className="dashboard">

    <div className="dashboard-header">
    <div className="dashboard-title">
        <div className="dashboard-title-with-logo">
        <img src="assets/iconChili2.png" alt="Chili AI Logo" className="dashboard-logo" />
        <div className="title-text">
            <h2>🌶️ Chili AI Assistant</h2>
            <p>Health Identification & Learning Intelligence</p>
        </div>
        </div>
        <p className="subtitle-desc">Detect chili diseases quickly and accurately using AI technology</p>
    </div>
    </div>
      

      
      <div className="main-actions">
        <div className="action-card primary-action">
          <div className="action-content">
            <h3>Capture/Upload Image</h3>
            <p>Photo diseased chili leaves and get instant diagnosis results</p>
            <div className="action-buttons">
              <Link to="/upload" className="action-btn">
                <FaCamera /> Take Photo
              </Link>
              <button className="action-btn secondary">
                <FaCamera /> Upload from Gallery
              </button>
            </div>
            <div className="photo-tips">
              <h4>Photo Tips:</h4>
              <ul>
                <li className="tip-good">✓ Ensure good lighting conditions</li>
                <li className="tip-good">✓ Focus on diseased leaves</li>
                <li className="tip-good">✓ Take close-up shots</li>
                <li className="tip-bad">✗ Avoid blurry or dark images</li>
              </ul>
            </div>
          </div>
          <div className="action-image">
            <div className="mock-phone">
              <div className="phone-screen">
                <div className="camera-preview"></div>
                <button className="capture-btn" onClick={quickScan}>
                  <FaCamera />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="action-card">
          <div className="action-content">
            <h3>Chat with AI Assistant</h3>
            <p>Ask anything about chili plants and get expert advice</p>
            <Link to="/chat" className="action-btn">
              <FaRobot /> Start Conversation
            </Link>
          </div>
        </div>
      </div>
      
      <div className="dashboard-bottom">
        <div className="recent-activities">
          <h3>Recent Activities</h3>
          <div className="activities-list">
            {recentActivities.map((activity, index) => (
              <div className="activity-item" key={index}>
                <div className="activity-time">{activity.time}</div>
                <div className="activity-details">
                  <div className="activity-action">{activity.action}</div>
                  <div className="activity-plant">{activity.plant}</div>
                </div>
                {activity.severity && (
                  <div className={`activity-severity ${activity.severity.toLowerCase()}`}>
                    {activity.severity}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className="environment-card">
          <h3>Optimal Growing Conditions</h3>
          <div className="condition">
            <FaThermometerHalf />
            <div>
              <h4>Temperature</h4>
              <p>25-30°C</p>
            </div>
            <div className="condition-status good">Ideal</div>
          </div>
          <div className="condition">
            <FaTint />
            <div>
              <h4>Humidity</h4>
              <p>65-75%</p>
            </div>
            <div className="condition-status warning">High</div>
          </div>
          <div className="condition">
            <FaChartLine />
            <div>
              <h4>Disease Risk</h4>
              <p>Medium</p>
            </div>
            <div className="condition-status medium">Monitor</div>
          </div>
          <button className="view-details">View Detailed Analytics</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
