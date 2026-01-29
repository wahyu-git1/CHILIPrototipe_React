// components/ChatAI.js
import React, { useState, useRef, useEffect } from 'react';
import { FaRobot, FaUser, FaPaperPlane, FaImage, FaHistory, FaLightbulb } from 'react-icons/fa';
import './ChatAI.css';

const ChatAI = ({ chatHistory, addToChatHistory }) => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: "Hello! I'm CHILI AI Assistant. I'm ready to help you with more information about Anthracnose. What would you like to know?", time: "01:55 PM" },
    { id: 2, sender: 'ai', text: "Thank you for your question! For more specific information about this issue, I recommend:\n1. Make sure you've identified the disease correctly through the photo feature\n2. Follow the recommended treatment that's been provided\n3. Consult with local agricultural extension officers for more detailed treatment\n\nDo you have any other questions I can help with?", time: "01:55 PM" }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  
  const quickQuestions = [
    "How to treat Anthracnose?",
    "Best fungicide for chili plants?",
    "How to prevent disease spread?",
    "Optimal conditions for chili?"
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    
    const userMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: inputText,
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);
    
    // Save to chat history
    addToChatHistory({
      question: inputText,
      time: userMessage.time,
      date: new Date().toLocaleDateString()
    });
    
    // Simulate AI response after delay
    setTimeout(() => {
      const aiResponses = [
        "Anthracnose can be treated with fungicides containing mancozeb or chlorothalonil. Apply every 7-10 days until the infection clears.",
        "For chili plants, I recommend using copper-based fungicides or those containing chlorothalonil. Always follow the manufacturer's instructions.",
        "To prevent disease spread: 1) Remove infected plant parts 2) Improve air circulation 3) Avoid overhead watering 4) Practice crop rotation.",
        "Chili plants thrive in temperatures between 25-30°C with moderate humidity. Ensure at least 6-8 hours of sunlight daily.",
        "I recommend consulting with local agricultural experts who can provide specific advice for your region's conditions and available products."
      ];
      
      const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
      
      const aiMessage = {
        id: messages.length + 2,
        sender: 'ai',
        text: randomResponse,
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question) => {
    setInputText(question);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleUploadImage = () => {
    alert("Image upload feature would open file picker. For demo, please type your question.");
  };

  return (
    <div className="chat-ai">
      <div className="chat-header">
        <div className="chat-title">
          <FaRobot className="chat-icon" />
          <div>
            <h2>CHILI AI Assistant</h2>
            <p>Ask anything about chili plants</p>
          </div>
        </div>
        <div className="chat-stats">
          <div className="stat">
            <span className="stat-value">{chatHistory.length}</span>
            <span className="stat-label">Questions Asked</span>
          </div>
          <div className="stat">
            <span className="stat-value">24h</span>
            <span className="stat-label">Response Time</span>
          </div>
        </div>
      </div>

      <div className="chat-container">
        <div className="chat-sidebar">
          <div className="sidebar-section">
            <h3>Quick Questions</h3>
            <div className="quick-questions">
              {quickQuestions.map((question, index) => (
                <button 
                  key={index} 
                  className="quick-question"
                  onClick={() => handleQuickQuestion(question)}
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
          
          <div className="sidebar-section">
            <h3>Chat History</h3>
            <div className="history-list">
              {chatHistory.length > 0 ? (
                chatHistory.slice(0, 5).map((chat, index) => (
                  <div className="history-item" key={index}>
                    <div className="history-question">{chat.question.substring(0, 30)}...</div>
                    <div className="history-time">{chat.time}</div>
                  </div>
                ))
              ) : (
                <p className="no-history">No chat history yet</p>
              )}
            </div>
          </div>
          
          <div className="sidebar-section">
            <h3>Tips for Best Results</h3>
            <div className="tips-list">
              <div className="tip-item">
                <FaLightbulb />
                <span>Be specific about symptoms</span>
              </div>
              <div className="tip-item">
                <FaLightbulb />
                <span>Include plant age and conditions</span>
              </div>
              <div className="tip-item">
                <FaLightbulb />
                <span>Mention previous treatments</span>
              </div>
              <div className="tip-item">
                <FaLightbulb />
                <span>Ask about prevention methods</span>
              </div>
            </div>
          </div>
        </div>

        <div className="chat-main">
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
                    {message.text.split('\n').map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i < message.text.split('\n').length - 1 && <br />}
                      </React.Fragment>
                    ))}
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

          <div className="input-container">
            <button className="input-action" onClick={handleUploadImage} title="Upload Image">
              <FaImage />
            </button>
            <div className="input-wrapper">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your question about chili plants..."
                rows="1"
              />
              <div className="input-hint">
                Press Enter to send • Shift+Enter for new line
              </div>
            </div>
            <button 
              className="send-button" 
              onClick={handleSendMessage}
              disabled={!inputText.trim()}
            >
              <FaPaperPlane />
            </button>
          </div>

          <div className="suggestions">
            <h4>Suggested Topics:</h4>
            <div className="suggestion-tags">
              <span className="tag" onClick={() => handleQuickQuestion("How to identify Anthracnose?")}>Anthracnose ID</span>
              <span className="tag" onClick={() => handleQuickQuestion("Organic treatment options?")}>Organic Treatment</span>
              <span className="tag" onClick={() => handleQuickQuestion("When to harvest after treatment?")}>Harvest Timing</span>
              <span className="tag" onClick={() => handleQuickQuestion("Best chili varieties resistant to disease?")}>Resistant Varieties</span>
            </div>
          </div>
        </div>
      </div>

      <div className="chat-features">
        <div className="feature-card">
          <div className="feature-icon">
            <FaImage />
          </div>
          <h4>Photo Analysis</h4>
          <p>Upload images for instant disease diagnosis</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">
            <FaHistory />
          </div>
          <h4>Chat History</h4>
          <p>Access previous conversations and recommendations</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">
            <FaLightbulb />
          </div>
          <h4>Expert Tips</h4>
          <p>Get personalized growing advice for your plants</p>
        </div>
      </div>
    </div>
  );
};

export default ChatAI;