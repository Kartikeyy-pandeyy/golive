import React, { memo } from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <div className="content">
        <h1>Hi, I am Kartikey</h1>
        <p>DevOps Engineer passionate about cloud infrastructure</p>
        <a href="https://kartikeyypandeyy.netlify.app/" className="portfolio-link">View Portfolio</a>
      </div>
    </div>
  );
}

export default memo(Home);