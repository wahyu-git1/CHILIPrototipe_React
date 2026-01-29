// components/DetectionResult.js (simplified version)
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  FaLeaf, FaSprayCan, FaCut, FaRecycle, 
  FaDownload, FaShareAlt, FaHistory 
} from 'react-icons/fa';
import './DetectionResult.css';

const DetectionResult = ({ addToDiseaseHistory }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedResult, setSelectedResult] = useState(0);

  const analysisResults = location.state?.analysisResults || [];
  const imagePreview = location.state?.imagePreview || null;

  // If no results
  if (!analysisResults || analysisResults.length === 0) {
    return (
      <div className="detection-result">
        <div className="empty-state">
          <FaLeaf className="empty-icon" />
          <h2>No Results Available</h2>
          <p>Please upload an image to get started</p>
          <Link to="/" className="back-btn">Back to Upload</Link>
        </div>
      </div>
    );
  }

  const currentResult = analysisResults[selectedResult];
  
  // Get structured advice directly from API
  const advice = currentResult?.advice || {};
  const causes = advice.causes || [];
  const solutions = advice.solutions || [];
  const treatmentPlan = advice.treatment_plan || [];
  const rawAdvice = advice.raw_advice || "No advice available";

  // Format confidence
  const confidencePercent = Math.round(currentResult.confidence * 100);

  const saveToHistory = () => {
    if (addToDiseaseHistory) {
      addToDiseaseHistory({
        name: currentResult.disease,
        accuracy: `${confidencePercent}%`,
        plant: 'Chili',
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()
      });
      alert('Saved to history!');
    }
  };

  // Simplified render functions
  return (
    <div className="detection-result">
      <div className="result-header">
        <h2>Disease Detected</h2>
        <div className="result-actions">
          <button className="action-icon" onClick={saveToHistory} title="Save to history">
            <FaHistory />
          </button>
        </div>
      </div>

      {/* Image with Bounding Box */}
      {imagePreview && currentResult.box && (
        <div className="image-detection-section">
          <div className="image-container">
            <img 
              src={imagePreview} 
              alt="Analyzed" 
              className="detected-image"
            />
            <div
              className="bounding-box"
              style={{
                left: `${currentResult.box[0]}px`,
                top: `${currentResult.box[1]}px`,
                width: `${currentResult.box[2] - currentResult.box[0]}px`,
                height: `${currentResult.box[3] - currentResult.box[1]}px`,
              }}
            />
          </div>
        </div>
      )}

      {/* Disease Info */}
      <div className="disease-info-card">
        <div className="disease-header">
          <FaLeaf className="disease-icon" />
          <div className="disease-details">
            <h3>{currentResult.disease}</h3>
            <p className="disease-type">{currentResult.type}</p>
          </div>
          <div className="confidence-badge">
            {confidencePercent}% Confidence
          </div>
        </div>

        {/* Causes */}
        {causes.length > 0 && (
          <div className="section">
            <h4>Causes</h4>
            <ul className="causes-list">
              {causes.map((cause, index) => (
                <li key={index}>{cause}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Solutions */}
        {solutions.length > 0 && (
          <div className="section">
            <h4>Recommended Solutions</h4>
            <div className="solutions-grid">
              {solutions.map((solution, index) => (
                <div key={index} className="solution-card">
                  <div className="solution-icon">
                    {index % 3 === 0 && <FaSprayCan />}
                    {index % 3 === 1 && <FaCut />}
                    {index % 3 === 2 && <FaRecycle />}
                  </div>
                  <p>{solution}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Treatment Plan */}
        {treatmentPlan.length > 0 && (
          <div className="section">
            <h4>Treatment Schedule (4 Weeks)</h4>
            <div className="treatment-timeline">
              {treatmentPlan.map((week, index) => (
                <div key={index} className="timeline-item">
                  <div className="week-circle">{index + 1}</div>
                  <div className="timeline-content">
                    <h5>{week.split(':')[0]}</h5>
                    <p>{week.split(':').slice(1).join(':').trim()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Raw Advice (fallback) */}
        {causes.length === 0 && (
          <div className="section">
            <h4>AI Advice</h4>
            <div className="raw-advice">
              <p>{rawAdvice}</p>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="navigation-buttons">
        <Link to="/" className="btn secondary">
          Analyze Another Image
        </Link>
        <Link to="/chat" className="btn primary">
          Ask AI Assistant
        </Link>
      </div>

      {/* Prevention Tips */}


    </div>
  );
};

export default DetectionResult;