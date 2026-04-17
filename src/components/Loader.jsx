import React from 'react';
import './Loader.css';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="spinner">
        <div className="cloud">
          <div className="cloud-puffs"></div>
        </div>
        <div className="sun"></div>
      </div>
      <p>Loading weather...</p>
    </div>
  );
};

export default Loader;
