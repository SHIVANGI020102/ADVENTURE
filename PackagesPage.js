import React from 'react';
import TravelPackages from '../components/TravelPackages';
import './Pages.css';

const Packages = () => {
  return (
    <div className="page travel-packages-page">
      <div className="page-header">
        <h1>Travel Packages</h1>
        <p>Explore our all-inclusive travel packages with flights, hotels, meals & activities</p>
      </div>
      <TravelPackages />
    </div>
  );
};

export default Packages;
