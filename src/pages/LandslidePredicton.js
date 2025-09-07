import React, { memo } from 'react';
import './page.css';

function LandslidePredicton() {
  return (
    <div className="page">
      <div className="content">
        <h1>Landslide Prediction</h1>
        <p>Machine learning model for natural disaster prediction</p>
        <p className="status">Live preview is not available for this particular project</p>
        <div className="links">
          <a href="https://github.com/Kartikeyy-pandeyy/landslide-alert-system" className="project-link">GitHub</a>
          <a href="https://kartikeyypandeyy.netlify.app/" className="project-link">Know More</a>
        </div>
      </div>
    </div>
  );
}

export default memo(LandslidePredicton);