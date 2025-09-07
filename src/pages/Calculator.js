import React, { memo } from 'react';
import './page.css';

function Calculator() {
  return (
    <div className="page">
      <div className="content">
        <h1>Calculator</h1>
        <p>A simple microservices based calculator</p>
        <p className="status">Live preview is not available for this particular project</p>
        <div className="links">
          <a href="https://github.com/Kartikeyy-pandeyy/frontend-calculator" className="project-link">GitHub</a>
          <a href="https://kartikeyypandeyy.netlify.app/" className="project-link">Know More</a>
        </div>
      </div>
    </div>
  );
}

export default memo(Calculator);