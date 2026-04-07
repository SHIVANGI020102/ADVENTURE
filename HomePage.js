import React, { useState } from 'react';
import Hero from '../components/Hero';
import './Pages.css';

const Home = () => {
  const [searchData, setSearchData] = useState({
    destination: '',
    travelType: '',
    duration: '',
    budget: ''
  });

  const destinations = [
    'Kerala', 'Goa', 'Andaman', 'Kashmir', 'Rajasthan', 'Himachal Pradesh',
    'Uttarakhand', 'Sikkim', 'Ladakh', 'Maharashtra', 'Tamil Nadu', 'Karnataka'
  ];

  const travelTypes = [
    'Adventure', 'Beach', 'Mountain', 'Cultural', 'Wildlife', 'Romantic', 'Family'
  ];

  const durations = [
    '3-5 Days', '1 Week', '10 Days', '2 Weeks', '3 Weeks', '1 Month'
  ];

  const budgets = [
    'Under ₹10,000', '₹10,000 - ₹25,000', '₹25,000 - ₹50,000', '₹50,000 - ₹75,000', 'Above ₹75,000'
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchData);
    // In a real app, this would navigate to packages with search parameters
    window.location.href = '/packages';
  };

  const handleInputChange = (field, value) => {
    setSearchData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="page home-page">
      <Hero />
      
      {/* Destination Search Section */}
      <section className="destination-search">
        <div className="container">
          <div className="search-header">
            <h2>Find Your Next Adventure</h2>
            <p>Search from 500+ destinations and 1000+ packages</p>
          </div>
          
          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-grid">
              <div className="search-field">
                <label>Where do you want to go?</label>
                <div className="search-input-wrapper">
                  <input
                    type="text"
                    list="destinations"
                    placeholder="Search destinations..."
                    value={searchData.destination}
                    onChange={(e) => handleInputChange('destination', e.target.value)}
                    className="search-input"
                  />
                  <datalist id="destinations">
                    {destinations.map(dest => (
                      <option key={dest} value={dest} />
                    ))}
                  </datalist>
                  <span className="search-icon">🔍</span>
                </div>
              </div>

              <div className="search-field">
                <label>Travel Type</label>
                <select
                  value={searchData.travelType}
                  onChange={(e) => handleInputChange('travelType', e.target.value)}
                  className="search-select"
                >
                  <option value="">Select travel type</option>
                  {travelTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="search-field">
                <label>Duration</label>
                <select
                  value={searchData.duration}
                  onChange={(e) => handleInputChange('duration', e.target.value)}
                  className="search-select"
                >
                  <option value="">Select duration</option>
                  {durations.map(duration => (
                    <option key={duration} value={duration}>{duration}</option>
                  ))}
                </select>
              </div>

              <div className="search-field">
                <label>Budget</label>
                <select
                  value={searchData.budget}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                  className="search-select"
                >
                  <option value="">Select budget</option>
                  {budgets.map(budget => (
                    <option key={budget} value={budget}>{budget}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="search-actions">
              <button type="submit" className="btn search-btn">
                Search Packages
              </button>
              <button type="button" className="btn secondary-btn" onClick={() => setSearchData({
                destination: '',
                travelType: '',
                duration: '',
                budget: ''
              })}>
                Clear Filters
              </button>
            </div>
          </form>

          {/* Popular Destinations */}
          <div className="popular-destinations">
            <h3>Popular Destinations</h3>
            <div className="destinations-grid">
              {['Kerala', 'Goa', 'Andaman', 'Kashmir'].map(dest => (
                <button
                  key={dest}
                  className="destination-chip"
                  onClick={() => handleInputChange('destination', dest)}
                >
                  {dest}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
