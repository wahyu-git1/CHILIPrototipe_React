// components/DetectionResult.js - Bagian yang Diperbaiki
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  FaLeaf, FaSprayCan, FaCut, FaRecycle, 
  FaDownload, FaShareAlt, FaHistory, FaChevronLeft 
} from 'react-icons/fa';
import './DetectionResult.css';

const DetectionResult = ({ addToDiseaseHistory }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedResult, setSelectedResult] = useState(0);
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
  const imageRef = useRef(null);
  const containerRef = useRef(null);

  const analysisResults = location.state?.analysisResults || [];
  const imagePreview = location.state?.imagePreview || null;

  // Get current detection result
  const currentResult = analysisResults[selectedResult];
  
  // Handle image load to get actual dimensions
  const handleImageLoad = () => {
    if (imageRef.current) {
      const img = imageRef.current;
      const container = containerRef.current;
      
      // Get container dimensions
      const containerRect = container.getBoundingClientRect();
      
      // Calculate displayed dimensions (considering object-fit: contain)
      const containerAspect = containerRect.width / containerRect.height;
      const imgAspect = img.naturalWidth / img.naturalHeight;
      
      let displayedWidth, displayedHeight, offsetX = 0, offsetY = 0;
      
      if (imgAspect > containerAspect) {
        // Image is wider than container
        displayedWidth = containerRect.width;
        displayedHeight = containerRect.width / imgAspect;
        offsetY = (containerRect.height - displayedHeight) / 2;
      } else {
        // Image is taller than container
        displayedHeight = containerRect.height;
        displayedWidth = containerRect.height * imgAspect;
        offsetX = (containerRect.width - displayedWidth) / 2;
      }
      
      setImageSize({
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        displayedWidth,
        displayedHeight,
        offsetX,
        offsetY,
        containerWidth: containerRect.width,
        containerHeight: containerRect.height
      });
    }
  };

  // Calculate bounding box position for responsive display
  const calculateBoundingBox = () => {
    if (!currentResult?.box || !imageSize.naturalWidth) return null;
    
    const [x1, y1, x2, y2] = currentResult.box;
    
    // Calculate scaling factors
    const scaleX = imageSize.displayedWidth / imageSize.naturalWidth;
    const scaleY = imageSize.displayedHeight / imageSize.naturalHeight;
    
    // Calculate position relative to container
    const left = imageSize.offsetX + (x1 * scaleX);
    const top = imageSize.offsetY + (y1 * scaleY);
    const width = (x2 - x1) * scaleX;
    const height = (y2 - y1) * scaleY;
    
    return {
      left: `${left}px`,
      top: `${top}px`,
      width: `${width}px`,
      height: `${height}px`,
      position: 'absolute',
      border: '3px solid #ff4444',
      backgroundColor: 'rgba(255, 68, 68, 0.1)',
      pointerEvents: 'none',
      borderRadius: '4px',
      boxShadow: '0 0 0 2px rgba(255, 68, 68, 0.3)'
    };
  };

  // Get structured advice from API
  const advice = currentResult?.advice || {};
  const causes = advice.causes || [];
  const solutions = advice.solutions || [];
  const treatmentPlan = advice.treatment_plan || [];

  // Format confidence
  const confidencePercent = currentResult ? Math.round(currentResult.confidence * 100) : 0;

  const saveToHistory = () => {
    if (addToDiseaseHistory && currentResult) {
      addToDiseaseHistory({
        id: Date.now(),
        name: currentResult.disease,
        accuracy: `${confidencePercent}%`,
        plant: 'Chili',
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        image: imagePreview
      });
      alert('Saved to history!');
    }
  };

  const downloadReport = () => {
    const reportData = {
      disease: currentResult?.disease || 'Unknown',
      confidence: `${confidencePercent}%`,
      date: new Date().toLocaleString(),
      causes,
      solutions,
      treatmentPlan
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `disease-report-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!analysisResults || analysisResults.length === 0) {
    return (
      <div className="detection-result">
        <div className="empty-state">
          <FaLeaf className="empty-icon" />
          <h2>No Results Available</h2>
          <p>Please upload an image to get started</p>
          <Link to="/" className="back-btn">
            <FaChevronLeft /> Back to Upload
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="detection-result">
      {/* Header with back button */}
      <div className="result-header">
        <button className="back-button" onClick={() => navigate('/')}>
          <FaChevronLeft /> Back
        </button>
        <div className="header-content">
          <h2>Disease Detection Results</h2>
          <p className="detection-time">
            {new Date().toLocaleDateString()} • {new Date().toLocaleTimeString()}
          </p>
        </div>
        <div className="result-actions">
          <button className="action-btn" onClick={saveToHistory} title="Save to history">
            <FaHistory />
            <span>Save</span>
          </button>
          <button className="action-btn" onClick={downloadReport} title="Download report">
            <FaDownload />
            <span>Report</span>
          </button>
          <button className="action-btn" onClick={() => alert('Share feature coming soon!')} title="Share">
            <FaShareAlt />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Multiple Results Tabs */}
      {analysisResults.length > 1 && (
        <div className="results-tabs">
          <h3>Detected Diseases:</h3>
          <div className="tabs-container">
            {analysisResults.map((result, index) => (
              <button
                key={index}
                className={`tab ${selectedResult === index ? 'active' : ''}`}
                onClick={() => setSelectedResult(index)}
              >
                <FaLeaf className="tab-icon" />
                <span className="tab-name">{result.disease}</span>
                <span className="tab-confidence">{Math.round(result.confidence * 100)}%</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="content-grid">
        {/* Left Column: Image and Disease Info */}
        <div className="left-column">
          {/* Image with Responsive Bounding Box */}
          <div className="image-section">
            <h3>Detection Preview</h3>
            <div className="image-container" ref={containerRef}>
              {imagePreview && (
                <>
                  <img
                    ref={imageRef}
                    src={imagePreview}
                    alt="Analyzed"
                    className="detected-image"
                    onLoad={handleImageLoad}
                  />
                  {currentResult?.box && imageSize.naturalWidth > 0 && (
                    <div className="bounding-box" style={calculateBoundingBox()}>
                      <div className="box-label">
                        {currentResult.disease} ({confidencePercent}%)
                      </div>
                    </div>
                  )}
                  <div className="image-overlay">
                    <div className="overlay-text">
                      <span className="disease-name">{currentResult?.disease}</span>
                      <span className="confidence-badge">{confidencePercent}% confidence</span>
                    </div>
                  </div>
                </>
              )}
            </div>
            
            {/* Disease Info Card */}
            <div className="disease-info-card">
              <div className="info-header">
                <FaLeaf className="disease-icon" />
                <div className="info-title">
                  <h3>{currentResult?.disease || 'Unknown'}</h3>
                  <p className="plant-part">{currentResult?.type || 'Unknown part'}</p>
                </div>
                <div className={`severity-badge ${confidencePercent > 70 ? 'high' : confidencePercent > 40 ? 'medium' : 'low'}`}>
                  {confidencePercent > 70 ? 'High Risk' : confidencePercent > 40 ? 'Medium Risk' : 'Low Risk'}
                </div>
              </div>
              
              <div className="info-stats">
                <div className="stat-item">
                  <div className="stat-label">Detection Accuracy</div>
                  <div className="stat-value">{confidencePercent}%</div>
                </div>
                <div className="stat-item">
                  <div className="stat-label">Affected Part</div>
                  <div className="stat-value">{currentResult?.type || 'N/A'}</div>
                </div>
                <div className="stat-item">
                  <div className="stat-label">Analysis Time</div>
                  <div className="stat-value">{new Date().toLocaleTimeString()}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Analysis and Treatment */}
        <div className="right-column">
          {/* Causes Section */}
          {causes.length > 0 && (
            <div className="analysis-section">
              <h3>🦠 Possible Causes</h3>
              <div className="causes-list">
                {causes.map((cause, index) => (
                  <div key={index} className="cause-item">
                    <div className="cause-number">{index + 1}</div>
                    <div className="cause-text">{cause}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Solutions Section */}
          {solutions.length > 0 && (
            <div className="analysis-section">
              <div className="section-header">
                <h3>💡 Recommended Solutions</h3>
                <span className="solution-count">{solutions.length} solutions</span>
              </div>
              <div className="solutions-grid">
                {solutions.map((solution, index) => (
                  <div key={index} className="solution-card">
                    <div className="solution-icon">
                      {index % 3 === 0 && <FaSprayCan />}
                      {index % 3 === 1 && <FaCut />}
                      {index % 3 === 2 && <FaRecycle />}
                    </div>
                    <div className="solution-content">
                      <h4>Solution {index + 1}</h4>
                      <p>{solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Treatment Plan */}
          {treatmentPlan.length > 0 && (
            <div className="analysis-section">
              <h3>📅 Treatment Schedule</h3>
              <div className="treatment-timeline">
                {treatmentPlan.map((week, index) => (
                  <div key={index} className="timeline-item">
                    <div className="timeline-marker">
                      <div className="marker-circle">{index + 1}</div>
                      <div className="marker-line"></div>
                    </div>
                    <div className="timeline-content">
                      <div className="timeline-header">
                        <h4>{week.split(':')[0]}</h4>
                        <span className="timeline-status">{index === 0 ? 'Current Week' : 'Upcoming'}</span>
                      </div>
                      <p>{week.split(':').slice(1).join(':').trim()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <Link to="/" className="action-btn secondary">
          <FaChevronLeft /> Analyze Another Image
        </Link>
        <Link 
          to="/chat" 
          state={{ 
            disease: currentResult?.disease,
            image: imagePreview,
            analysis: currentResult
          }}
          className="action-btn primary"
        >
          Ask AI Assistant
        </Link>
        <button className="action-btn outline" onClick={saveToHistory}>
          <FaHistory /> Save to History
        </button>
      </div>
    </div>
  );
};

export default DetectionResult;