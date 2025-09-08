import React from 'react';
import './FuturisticLoader.css';

const FuturisticLoader = ({ size = 'medium', text = 'Loading...' }) => {
  return (
    <div className="futuristic-loader-container">
      <div className={`futuristic-loader ${size}`}>
        <div className="loader-ring">
          <div className="loader-ring-inner"></div>
          <div className="loader-ring-outer"></div>
          <div className="loader-pulse"></div>
        </div>
        <div className="loader-particles">
          <div className="particle particle-1"></div>
          <div className="particle particle-2"></div>
          <div className="particle particle-3"></div>
          <div className="particle particle-4"></div>
          <div className="particle particle-5"></div>
          <div className="particle particle-6"></div>
        </div>
        <div className="loader-core">
          <div className="core-pulse"></div>
        </div>
      </div>
      {text && <div className="loader-text">{text}</div>}
    </div>
  );
};

export default FuturisticLoader;
