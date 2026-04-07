import React from 'react';
import About from '../components/About';

import './Pages.css';

const AboutPage = () => {
  return (
    <div className="page">
      <div className="page-header">
        <h1>About Us</h1>
        <p>Learn more about our travel company and mission</p>
      </div>
      <About />
    </div>
  );
};

export default AboutPage;
