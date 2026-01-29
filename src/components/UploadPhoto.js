// components/UploadPhoto.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCamera, FaUpload, FaLightbulb } from 'react-icons/fa';
import './UploadPhoto.css';

const API_URL = "http://localhost:8000"; 


const UploadPhoto = () => {
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImageFile(file); // Store the file for further processing
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      setError(null);
    }
  };

  const handleCapture = () => {
    // In a real app, this would access the device camera
    alert("Camera access would be requested here. This is a placeholder.");
  };

  const analyzeImage =  async () => {
    if (!imagePreview) {
      alert("Please upload or capture an image first.");
      return;
    }
    
    setIsLoading(true);
    setError(null);

    
    try {
      const formData = new FormData();
      formData.append('file', imageFile);
      
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        body: formData,
        headers: {
          // Don't set Content-Type header - browser will set it with boundary
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.status === 'success' && data.results) {
        // Pass the API results to the detection page
        navigate('/detection', { 
          state: { 
            analysisResults: data.results,
            imagePreview: imagePreview
          } 
        });
      } else {
        throw new Error('Invalid response format from server');
      }
    } catch (error) {
      console.error('Error analyzing image:', error);
      setError(`Error: ${error.message}. Make sure the API server is running on http://localhost:8000`);
      setIsLoading(false);
    }
  };

  

  const exampleImages = [
    { id: 1, name: 'Anthracnose', desc: 'Dark sunken lesions on leaves' },
    { id: 2, name: 'Powdery Mildew', desc: 'White powdery spots' },
    { id: 3, name: 'Leaf Spot', desc: 'Brown spots with yellow halo' },
    { id: 4, name: 'Healthy Leaf', desc: 'Green and uniform texture' },
  ];

  return (
    <div className="upload-photo">
      <div className="upload-header">
        <h2>Photo Examples & Capture</h2>
        <p>Focus on leaves showing disease symptoms for accurate detection</p>
      </div>

      <div className="upload-content">
        <div className="upload-options">
          <div className="upload-card">
            <div className="upload-icon">
              <FaCamera />
            </div>
            <h3>Take Photo</h3>
            <p>Use your camera to capture real-time images</p>
            <button className="upload-btn" onClick={handleCapture}>
              <FaCamera /> Open Camera
            </button>
            <p className="note">Requires camera permission</p>
          </div>

          <div className="upload-card">
            <div className="upload-icon">
              <FaUpload />
            </div>
            <h3>Upload from Gallery</h3>
            <p>Choose existing photos from your device</p>
            <label className="upload-btn">
              <FaUpload /> Choose File
              <input 
                type="file" 
                accept="image/*"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
            </label>
            <p className="note">Supports JPG, PNG up to 10MB</p>
          </div>
        </div>

        <div className="image-preview-section">
          <h3>Image Preview</h3>
          <div className="preview-container">
            {imagePreview ? (
              <div className="preview-with-controls">
                <img src={imagePreview} alt="Preview" className="image-preview" />
                <div className="preview-controls">
                  <button className="control-btn" onClick={() => {
                    setImagePreview(null);
                    setImageFile(null);
                    setError(null);
                  }}>
                    Remove
                  </button>
                  <button className="control-btn primary" onClick={analyzeImage} disabled={isLoading}>
                    {isLoading ? 'Analyzing...' : 'Analyze Image'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="empty-preview">
                <FaCamera className="empty-icon" />
                <p>No image selected</p>
                <p className="empty-sub">Upload or capture an image to get started</p>
              </div>
            )}
          </div>
          {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
        </div>

        <div className="photo-tips-section">
          <div className="tips-header">
            <FaLightbulb className="tips-icon" />
            <h3>Photo Tips for Best Results</h3>
          </div>
          <div className="tips-grid">
            <div className="tip-card good">
              <h4>✓ Do's</h4>
              <ul>
                <li>Ensure good lighting conditions</li>
                <li>Focus on diseased leaves</li>
                <li>Take close-up shots</li>
                <li>Capture multiple angles</li>
              </ul>
            </div>
            <div className="tip-card bad">
              <h4>✗ Don'ts</h4>
              <ul>
                <li>Avoid blurry or dark images</li>
                <li>Don't include entire plant</li>
                <li>Avoid mixed backgrounds</li>
                <li>No water droplets on leaves</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPhoto;