import React from 'react';
import Tours from '../components/Tours';
import './Pages.css';

const ToursPage = () => {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Tours</h1>
        <p>Join our guided tours to amazing destinations</p>
      </div>
      <Tours />
    </div>
  );
};

export default ToursPage;
