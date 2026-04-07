import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Events.css';

const Events = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [likedEvents, setLikedEvents] = useState(new Set());

  const events = [
    {
      id: 1,
      title: 'Everest Camp Trek',
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      description: 'Experience the ultimate adventure with our Everest Base Camp trek.',
      price: 2999,
      duration: '14 Days',
      difficulty: 'Hard',
      seats: 12
    },
    {
      id: 2,
      title: 'Walking Holidays',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
      description: 'Discover scenic trails and hidden gems on our guided walking holidays. Perfect for nature lovers and outdoor enthusiasts.',
      price: 1999,
      duration: '7 Days',
      difficulty: 'Easy',
      seats: 15
    },
    {
      id: 3,
      title: 'Andaman Beaches',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      description: 'Relax on pristine beaches and explore crystal-clear waters in the beautiful Andaman Islands. A tropical paradise awaits.',
      price: 2499,
      duration: '10 Days',
      difficulty: 'Medium',
      seats: 10
    }
  ];

  const handleLike = (eventId) => {
    const newLikes = new Set(likedEvents);
    if (newLikes.has(eventId)) {
      newLikes.delete(eventId);
    } else {
      newLikes.add(eventId);
    }
    setLikedEvents(newLikes);
  };

  return (
    <section id="events" className="section events">
      <div className="container">
        <h2 className="section-title">Upcoming Events</h2>
        <div className="events-grid">
          {events.map(event => (
            <div key={event.id} className="event-card">
              <div className="event-image">
                <img src={event.image} alt={event.title} />
                <div className="event-overlay">
                  <button className="btn">Learn More</button>
                </div>
              </div>
              <div className="event-content">
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <div className="event-meta">
                  <span className="price">${event.price}</span>
                  <span className="duration">{event.duration}</span>
                  <span className="difficulty">{event.difficulty}</span>
                </div>
                <div className="event-actions">
                  <button 
                    className={`like-btn ${likedEvents.has(event.id) ? 'liked' : ''}`}
                    onClick={() => handleLike(event.id)}
                  >
                    {likedEvents.has(event.id) ? '❤️' : '🤍'}
                  </button>
                  <Link to="/contact" className="btn">Book Now</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
