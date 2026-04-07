import React from 'react';
import './Tours.css';

const Tours = () => {
  const tourImages = [
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80',
    'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  ];

  return (
    <section className="section tours">
      <div className="container">
        <h2 className="section-title">Upcoming Tours & Destination</h2>
        <div className="tours-content">
          <div className="tours-info">
            <h3>Discover Your Next Adventure</h3>
            <p>
              Join us on unforgettable journeys to some of the world's most spectacular destinations. 
              From the majestic peaks of the Himalayas to the pristine beaches of tropical paradises, 
              our carefully curated tours offer something for every type of traveler.
            </p>
            <p>
              Upcoming tours include mountain expeditions, cultural immersions, wildlife safaris, 
              and beach relaxation packages. All tours are led by experienced guides and include 
              accommodation, meals, and transportation.
            </p>
            <p>
              <strong>Next departure:</strong> December 15, 2024 - Himalayan Adventure Trek
            </p>
            <button className="btn tours-btn">Learn More</button>
          </div>
          <div className="tours-gallery">
            <div className="tours-grid">
              {tourImages.map((image, index) => (
                <div key={index} className="tour-image">
                  <img src={image} alt={`Tour destination ${index + 1}`} />
                  <div className="tour-image-overlay">
                    <span>Destination {index + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tours;
