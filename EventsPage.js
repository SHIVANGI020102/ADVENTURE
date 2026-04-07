import React from 'react';
import Events from '../components/Events';
import './Pages.css';

const EventsPage = () => {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Events</h1>
        <p>Discover our upcoming travel events and adventures</p>
      </div>
      <Events />
    </div>
  );
};

export default EventsPage;
