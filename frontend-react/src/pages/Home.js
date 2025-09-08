import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI medical assistant specializing in first aid guidance. Please describe your symptoms or emergency situation, and I'll provide immediate first aid steps and medical guidance. Remember, this is not a substitute for professional medical care - always call emergency services for life-threatening situations.",
      sender: 'ai'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputMessage
        })
      });

      if (response.ok) {
        const data = await response.json();
        const aiMessage = {
          id: Date.now() + 1,
          text: data.response,
          sender: 'ai'
        };
        setMessages(prev => [...prev, aiMessage]);
      } else {
        throw new Error('Failed to get response');
      }
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: 'Sorry, I encountered an error. Please try again.',
        sender: 'ai'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6 fade-in-up">
              <h1 className="hero-title">
                Intelligent Electronic Healthcare Automation Platform
              </h1>
              <p className="hero-subtitle">
                Experience the future of healthcare with AI-driven diagnosis, automated appointment booking, 
                and secure patient data management. Get preliminary medical guidance and connect with specialists instantly.
              </p>
              <div className="hero-buttons">
                <Link to="/appointments" className="btn btn-primary btn-lg">
                  <i className="fas fa-calendar-alt me-2"></i>Book Appointment
                </Link>
              </div>
            </div>
            <div className="col-lg-6 slide-in-right">
              <div className="hero-image">
                <i className="fas fa-hospital-user"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Chat Section */}
      <section className="ai-chat-section py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="ai-chat-container">
                <div className="ai-chat-header">
                  <h2>AI FIRST AID</h2>
                  <p>Describe your symptoms or emergency for immediate first aid guidance!</p>
                </div>
                
                <div className="chat-messages" id="chatMessages">
                  {messages.map((message) => (
                    <div key={message.id} className={`message ${message.sender}-message`}>
                      <div className="message-content">
                        {message.sender === 'ai' && (
                          <div className="avatar">
                            <i className="fas fa-robot"></i>
                          </div>
                        )}
                        <div className="text">{message.text}</div>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="message ai-message">
                      <div className="message-content">
                        <div className="avatar">
                          <i className="fas fa-robot"></i>
                        </div>
                        <div className="text">
                          <div className="typing-indicator">
                            <span></span>
                            <span></span>
                            <span></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="chat-input-container">
                  <div className="input-wrapper">
                    <input 
                      type="text" 
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Describe your symptoms here..."
                      disabled={isLoading}
                      autoComplete="off"
                    />
                    <button 
                      onClick={sendMessage}
                      disabled={isLoading || !inputMessage.trim()}
                      className="send-button"
                    >
                      <i className="fas fa-paper-plane"></i>
                      <span>SEND</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-5">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="section-title">Why Choose E-Hospital?</h2>
              <p className="section-subtitle">
                Experience the future of healthcare with our innovative platform
              </p>
            </div>
          </div>
          
          <div className="row">

            <div className="col-lg-4 col-md-6 mb-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-brain"></i>
                </div>
                <h4>AI Diagnosis</h4>
                <p>
                  Get instant preliminary medical guidance and first aid recommendations from our 
                  advanced AI assistant. Available 24/7 for immediate health support.
                </p>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-user-md"></i>
                </div>
                <h4>Expert Specialists</h4>
                <p>
                  Connect with qualified doctors and specialists across various medical fields. 
                  Book appointments that fit your schedule.
                </p>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-mobile-alt"></i>
                </div>
                <h4>Easy Management</h4>
                <p>
                  Manage your appointments, view medical history, and track your health journey 
                  all in one convenient platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h3>Ready to Start Your Health Journey?</h3>
              <p className="mb-4">
                Join thousands of patients who trust E-Hospital for their healthcare needs.
              </p>
              {!isAuthenticated ? (
                <Link to="/register" className="btn btn-primary btn-lg">
                  <i className="fas fa-user-plus me-2"></i>Create Account
                </Link>
              ) : (
                <Link to="/dashboard" className="btn btn-primary btn-lg">
                  <i className="fas fa-tachometer-alt me-2"></i>Go to Dashboard
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
