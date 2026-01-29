import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import UploadPhoto from './components/UploadPhoto';
import DetectionResult from './components/DetectionResult';
import ChatAI from './components/ChatAI';
import Sidebar from './components/Sidebar';
import './App.css';

function App() {
  const [language, setLanguage] = useState('English');
  const [diseaseHistory, setDiseaseHistory] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);

  const addToDiseaseHistory = (diseaseData) => {
    setDiseaseHistory(prev => [diseaseData, ...prev.slice(0, 4)]);
  };

  const addToChatHistory = (chatData) => {
    setChatHistory(prev => [...prev, chatData]);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'English' ? 'Indonesia' : 'English');
  };

  return (
    <Router>
      <div className="app">
        <Sidebar />
        <div className="main-content">
          <header className="app-header">
            <div className="header-left">
              <img src="assets/logo.png" alt="Chili AI Logo" className="header-logo" />
              <div className="header-text">
                <h1> AI Assistant</h1>
                <p className="subtitle">Health Identification & Learning Intelligence</p>
              </div>
            </div>


            <div className="header-right">
              <button className="language-toggle" onClick={toggleLanguage}>
                {language}
              </button>
              <div className="user-profile">
                <span className="user-initial">U</span>
              </div>
            </div>
          </header>
          
          <Routes>
            <Route path="/" element={
              <Dashboard 
                language={language}
                diseaseHistory={diseaseHistory}
                addToDiseaseHistory={addToDiseaseHistory}
              />
            } />
            <Route path="/upload" element={<UploadPhoto />} />
            <Route path="/detection" element={
              <DetectionResult 
                addToDiseaseHistory={addToDiseaseHistory}
              />
            } />
            <Route path="/chat" element={
              <ChatAI 
                chatHistory={chatHistory}
                addToChatHistory={addToChatHistory}
              />
            } />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
