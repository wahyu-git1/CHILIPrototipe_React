// components/ChatAI.js - Minimalist Version
import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  FaRobot, FaUser, FaPaperPlane, FaChevronLeft,
  FaLeaf, FaSprayCan, FaSun, FaTint, FaBars, FaTimes
} from 'react-icons/fa';
import './ChatAI.css';

const API_URL = "http://localhost:8000";

const ChatAI = ({ chatHistory, addToChatHistory }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get disease and analysis context from navigation state
  const diseaseFromState = location.state?.disease || 'Chili Disease';
  const analysisFromState = location.state?.analysis;
  
  const [messages, setMessages] = useState(() => {
    const welcomeMessage = analysisFromState ? 
      `Hello! I'm your CHILI AI Assistant. I see you've detected **${diseaseFromState}** with ${Math.round(analysisFromState.confidence * 100)}% confidence. I'm here to help you understand this disease better and provide personalized treatment advice. What would you like to know first?` :
      `Hello! I'm your CHILI AI Assistant. I'm here to help you with any questions about chili plant diseases. How can I assist you today?`;
    
    return [
      { 
        id: 1, 
        sender: 'ai', 
        text: welcomeMessage, 
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        type: 'welcome'
      }
    ];
  });
  
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isConnected, setIsConnected] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Quick questions based on context
  const quickQuestions = analysisFromState ? [
    `What are the specific symptoms of ${diseaseFromState}?`,
    `What's the best immediate treatment for ${diseaseFromState}?`,
    `How can I prevent ${diseaseFromState} from spreading?`,
    `Are there organic treatments for ${diseaseFromState}?`
  ] : [
    `How do I identify common chili diseases?`,
    `What causes yellow spots on chili leaves?`,
    `Best practices for chili plant care?`,
    `How to prevent fungal infections in chili?`
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    checkConnection();
  }, []);

  // Auto-resize textarea
  useEffect(() => {
    const ta = inputRef.current;
    if (ta) {
      ta.style.height = 'auto';
      const newHeight = Math.min(ta.scrollHeight, 200);
      ta.style.height = newHeight + 'px';
    }
  }, [inputText]);

  const checkConnection = async () => {
    try {
      const response = await fetch(`${API_URL}/health`);
      if (response.ok) {
        setIsConnected(true);
      } else {
        setIsConnected(false);
      }
    } catch (error) {
      console.error('Backend connection error:', error);
      setIsConnected(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;
    
    const userMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: inputText,
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      type: 'question'
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);
    
    // Save to chat history
    if (addToChatHistory) {
      addToChatHistory({
        question: inputText,
        disease: diseaseFromState,
        time: userMessage.time,
        date: new Date().toLocaleDateString()
      });
    }
    
    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputText,
          context: JSON.stringify({
            disease: diseaseFromState,
            confidence: analysisFromState?.confidence || 0,
            plant_part: analysisFromState?.type || 'unknown'
          })
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      const aiMessage = {
        id: messages.length + 2,
        sender: 'ai',
        text: data.reply || "I'm here to help! Could you rephrase your question?",
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        type: 'answer'
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error calling AI:', error);
      
      // Fallback responses
      const fallbackResponses = analysisFromState ? [
        `Based on your detection of ${diseaseFromState}, I recommend immediate treatment with appropriate fungicides. Remove affected leaves and improve air circulation.`,
        `For ${diseaseFromState}, ensure proper watering practices and consider using organic treatments like neem oil or baking soda solutions.`,
        `${diseaseFromState} often spreads in humid conditions. Reduce humidity around plants and avoid overhead watering.`
      ] : [
        `For chili diseases, proper identification is key. Look for specific patterns on leaves and fruits.`,
        `Maintain good garden hygiene, proper spacing, and regular inspection to prevent diseases.`,
        `Most chili diseases respond well to early treatment. Remove affected parts and apply appropriate treatments.`
      ];
      
      const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
      
      const aiMessage = {
        id: messages.length + 2,
        sender: 'ai',
        text: randomResponse,
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        type: 'answer'
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickQuestion = (question) => {
    setInputText(question);
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 100);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    if (window.confirm('Clear chat history?')) {
      setMessages([messages[0]]); // Keep only welcome message
    }
  };

  const handleGoBack = () => {
    if (analysisFromState) {
      navigate('/detection');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="chat-ai minimal">
      {/* Header - Minimal */}
      <div className="chat-header">
        <button className="back-button" onClick={handleGoBack}>
          <FaChevronLeft />
        </button>
        
        
        <div className="chat-title">
          <FaRobot className="title-icon" />
          <div>
            <h2>CHILI AI</h2>
            <p className="context-info">
              {analysisFromState ? 
                `Discussing: ${diseaseFromState}` : 
                'Chili Plant Assistant'}
            </p>
          </div>
        </div>
        
        <button 
          className="menu-button" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Dropdown Menu */}
      {isMenuOpen && (
        <div className="dropdown-menu">
          <button onClick={clearChat} className="menu-item">
            Clear Chat
          </button>
          <button onClick={() => navigate('/')} className="menu-item">
            New Analysis
          </button>
          <button onClick={() => navigate('/detection')} className="menu-item">
            View Results
          </button>
        </div>
      )}

      {/* Messages Container */}
      <div className="messages-container">
        {messages.map((message) => (
          <div 
            key={message.id} 
            className={`message ${message.sender === 'ai' ? 'ai-message' : 'user-message'}`}
          >
            <div className="message-avatar">
              {message.sender === 'ai' ? <FaRobot /> : <FaUser />}
            </div>
            <div className="message-content">
              <div className="message-text">
                {message.text}
              </div>
              <div className="message-time">{message.time}</div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="message ai-message">
            <div className="message-avatar">
              <FaRobot />
            </div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Questions - Minimal */}
      {/* {!isTyping && (
        <div className="quick-questions-bar">
          <div className="questions-scroll">
            {quickQuestions.map((question, index) => (
              <button 
                key={index} 
                className="quick-question-chip"
                onClick={() => handleQuickQuestion(question)}
              >
                {question}
              </button>
            ))}
          </div>


        </div>
      )} */}

      {/* Input Area - Minimal */}


      <div className="input-container">
        <div className="input-wrapper">
          <textarea
            ref={inputRef}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={`Ask about ${diseaseFromState}...`}
            rows="1"
          />
          {!isConnected && (
            <div className="connection-status">
              Offline Mode
            </div>
          )}
        </div>
        
        <button 
          className="send-button" 
          onClick={handleSendMessage}
          disabled={!inputText.trim() || isTyping}
        >
          <FaPaperPlane />
        </button>
      </div>
    </div>
  );
};

export default ChatAI;