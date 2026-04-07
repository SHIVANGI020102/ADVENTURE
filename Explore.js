import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Explore.css';

const Explore = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const destinations = [
    {
      id: 1,
      name: 'Kerala',
      emoji: '🌿',
      locations: 'Munnar, Alleppey',
      image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1600&q=80',
      category: 'domestic'
    },
    {
      id: 2,
      name: 'Goa',
      emoji: '🏖️',
      locations: 'Beaches, Nightlife',
      image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1600&q=80',
      category: 'domestic'
    },
    {
      id: 3,
      name: 'Andaman Islands',
      emoji: '🌊',
      locations: 'Port Blair, Havelock',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
      category: 'domestic'
    },
    {
      id: 4,
      name: 'Kashmir',
      emoji: '❄️',
      locations: 'Srinagar, Gulmarg',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtnp1UMbVDUi5EhgkWhFS9o0f8IzXvPBg0rw&s',
      category: 'domestic'
    },
    {
      id: 5,
      name: 'Rajasthan',
      emoji: '🏜️',
      locations: 'Jaipur, Jaisalmer',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOE1OjTFDklz3MKTVd8IOgjLZFEJTE7ZAX_Q&s',
      category: 'domestic'
    },
    {
      id: 6,
      name: 'Himachal',
      emoji: '🏔️',
      locations: 'Manali, Shimla',
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80',
      category: 'domestic'
    },
    {
      id: 7,
      name: 'Rishikesh',
      emoji: '🧘',
      locations: 'Yoga Capital, Adventure',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROVlI-xnNiRpeSNfgraHwBof-s-hqmc6JR1Q&s',
      category: 'domestic'
    },
    {
      id: 8,
      name: 'Sikkim',
      emoji: '🌄',
      locations: 'North East Paradise',
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=80',
      category: 'domestic'
    },
    {
      id: 9,
      name: 'Dubai',
      emoji: '🏙️',
      locations: 'Luxury, Shopping',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqTX_Un1FjS5z2zqHkbnRfQCSrZyxS2l7E0w&s',
      category: 'international'
    },
    {
      id: 10,
      name: 'Maldives',
      emoji: '🏝️',
      locations: 'Island Paradise',
      image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=80',
      category: 'international'
    },
    {
      id: 11,
      name: 'Bali',
      emoji: '🌺',
      locations: 'Spiritual Retreat',
      image: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=1600&q=80',
      category: 'international'
    },
    {
      id: 12,
      name: 'Singapore',
      emoji: '🇸🇬',
      locations: 'Modern Cityscape',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq6PZHPtLeOjCmcjevZs95sIHuWPRqaRCbVw&s',
      category: 'international'
    },
    {
      id: 13,
      name: 'Thailand',
      emoji: '🇹🇭',
      locations: 'Phuket, Bangkok',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
      category: 'international'
    },
    {
      id: 14,
      name: 'Switzerland',
      emoji: '🇨🇭',
      locations: 'Alps Adventure',
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80',
      category: 'international'
    },
    {
      id: 15,
      name: 'Europe',
      emoji: '🇫🇷🇮🇹',
      locations: 'Paris, Rome',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80',
      category: 'international'
    },
    {
      id: 16,
      name: 'USA',
      emoji: '🇺🇸',
      locations: 'California, Vegas',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
      category: 'international'
    },
    {
      id: 17,
      name: 'Australia',
      emoji: '🇦🇺',
      locations: 'Great Barrier Reef',
      image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80',
      category: 'international'
    },
    {
      id: 18,
      name: 'Japan',
      emoji: '🇯🇵',
      locations: 'Cherry Blossom',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80',
      category: 'international'
    },
    {
      id: 19,
      name: 'Egypt',
      emoji: '🇪🇬',
      locations: 'Ancient Wonders',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSgIJ-S0KrEHwNy9AX2DyI8xvLOe8UwrYobw&s',
      category: 'international'
    },
    {
      id: 20,
      name: 'Kenya',
      emoji: '🐘',
      locations: 'Safari Adventure',
      image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=1600&q=80',
      category: 'international'
    }
  ];

  const domesticDestinations = destinations.filter(dest => dest.category === 'domestic');
  const internationalDestinations = destinations.filter(dest => dest.category === 'international');

  return (
    <section className="explore">
      <div className="explore-overlay"></div>
      <div className="container">
        <div className="explore-content">
          
          <p className="explore-text">
            Travel opens doors to new experiences, cultures, and perspectives. 
            Whether you're seeking adventure in the mountains, relaxation on pristine beaches, 
            or immersion in vibrant cities, the world offers endless possibilities. 
            Every journey is an opportunity to discover not just new places, but also yourself. 
            Step out of your comfort zone and embrace the wonder that awaits beyond the horizon.
          </p>
          
          <div className="destinations-section">
            <div className="destinations-category">
              <h3 className="category-title">
                <span className="category-icon">🇮🇳</span>
                Domestic Destinations
              </h3>
              <div className="destinations-grid">
                {domesticDestinations.map((destination) => (
                  <div 
                    key={destination.id}
                    className={`destination-card ${hoveredCard === destination.id ? 'hovered' : ''}`}
                    onMouseEnter={() => setHoveredCard(destination.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div className="destination-image-container">
                      <img 
                        src={destination.image} 
                        alt={destination.name}
                        className="destination-image"
                      />
                      <div className="destination-overlay">
                        <span className="destination-emoji">{destination.emoji}</span>
                      </div>
                    </div>
                    <div className="destination-info">
                      <h4 className="destination-name">{destination.name}</h4>
                      <p className="destination-locations">{destination.locations}</p>
                    </div>
                    <Link 
                      to="/packages" 
                      className="destination-link"
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    >
                      Explore Packages
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="destinations-category">
              <h3 className="category-title">
                <span className="category-icon">🌍</span>
                International Destinations
              </h3>
              <div className="destinations-grid">
                {internationalDestinations.map((destination) => (
                  <div 
                    key={destination.id}
                    className={`destination-card ${hoveredCard === destination.id ? 'hovered' : ''}`}
                    onMouseEnter={() => setHoveredCard(destination.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div className="destination-image-container">
                      <img 
                        src={destination.image} 
                        alt={destination.name}
                        className="destination-image"
                      />
                      <div className="destination-overlay">
                        <span className="destination-emoji">{destination.emoji}</span>
                      </div>
                    </div>
                    <div className="destination-info">
                      <h4 className="destination-name">{destination.name}</h4>
                      <p className="destination-locations">{destination.locations}</p>
                    </div>
                    <Link 
                      to="/packages" 
                      className="destination-link"
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    >
                      Explore Packages
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="explore-cta">
            <Link to="/packages" className="btn explore-btn">
              View All Packages
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Explore;
