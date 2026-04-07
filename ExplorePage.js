import React from 'react';
import Explore from '../components/Explore';
import './Pages.css';

const ExplorePage = () => {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Explore</h1>
        <p>Discover amazing destinations around the world</p>
      </div>
      <Explore />
    </div>
  );
};

export default ExplorePage;
