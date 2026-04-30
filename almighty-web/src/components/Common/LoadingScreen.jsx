import React from 'react';
import '../Styles/LoadingScreen.css';

const LoadingScreen = () => {
  return (
    <div className="loading-container">
      <div className="loading-box">
        <div className="loading-bar"></div>
        <p className="loading-text">LOADING DATA...</p>
      </div>
    </div>
  );
};

export default LoadingScreen;