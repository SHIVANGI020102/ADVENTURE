import React, { useState } from 'react';
import './About.css';

const About = () => {
  const [activeTab, setActiveTab] = useState('mission');

  const stats = [
    { number: '500+', label: 'Destinations' },
    { number: '50+', label: 'Countries' },
    { number: '1000+', label: 'Happy Travelers' },
    { number: '10+', label: 'Years Experience' }
  ];

  const services = [
    {
      icon: '🌍',
      title: 'International & Domestic Tour Packages',
      description: 'Customized travel itineraries for every budget and preference.'
    },
    {
      icon: '✈️',
      title: 'Flight Booking',
      description: 'Best deals on domestic and international flights for a smooth journey.'
    },
    {
      icon: '🛂',
      title: 'Visa Assistance',
      description: 'Expert guidance and hassle-free visa processing for your travel needs.'
    },
    {
      icon: '🛡️',
      title: 'Travel Insurance',
      description: 'Secure your trip with comprehensive travel insurance for peace of mind.'
    },
    {
      icon: '🏨',
      title: 'Hotel Reservations',
      description: 'Stay at the best hotels with exclusive deals.'
    },
    {
      icon: '🚗',
      title: 'Airport Transfers & Transport',
      description: 'Comfortable and convenient transfers for stress-free travel.'
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      trip: "Kerala Backwaters",
      text: "The team at Adventure Destinations made our honeymoon absolutely magical! They knew exactly what we wanted and even suggested hidden gems we would have never found on our own.",
      rating: 5
    },
    {
      name: "Rahul Mehta",
      trip: "Andaman Islands",
      text: "I've traveled with several companies before, but the personal touch here is unmatched. They actually care about your experience, not just the booking.",
      rating: 5
    },
    {
      name: "Anjali Patel",
      trip: "Kashmir Valley",
      text: "From the moment I called to inquire, I felt like I was talking to a friend who genuinely loves travel. They made everything so easy and stress-free!",
      rating: 5
    }
  ];

  const team = [
    {
      name: "Amit Kumar",
      role: "Founder & Chief Explorer",
      bio: "Amit has been exploring the world for 15 years and started Adventure Destinations with a simple mission: to help people discover the joy of authentic travel.",
      favorite: "Ladakh"
    },
    {
      name: "Sarah Johnson",
      role: "Head of Customer Experience",
      bio: "Sarah believes that great travel experiences start with great conversations. She's here to make sure your journey is perfect from start to finish.",
      favorite: "Kerala"
    },
    {
      name: "Mike Chen",
      role: "Adventure Specialist",
      bio: "Mike lives for adrenaline-pumping experiences and knows all the best spots for hiking, diving, and adventure sports across Asia.",
      favorite: "Goa"
    }
  ];

  const reasons = [
    {
      icon: '🗺️',
      title: 'Wide Range of Destinations',
      description: 'From breathtaking international locations to hidden domestic gems, we offer the best travel experiences.'
    },
    {
      icon: '🎯',
      title: 'Customized Travel Packages',
      description: 'We design itineraries that match your preferences, budget, and style.'
    },
    {
      icon: '👥',
      title: 'Expert Travel Assistance',
      description: 'Our team of travel professionals ensures hassle-free bookings and 24/7 support.'
    },
    {
      icon: '💰',
      title: 'Best Deals & Discounts',
      description: 'Get exclusive offers on flights, hotels, and complete holiday packages.'
    },
    {
      icon: '✨',
      title: 'Seamless Travel Experience',
      description: 'From visa assistance to guided tours, we handle every detail.'
    }
  ];

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-header">
          
          <div className="about-intro">
            <h1>Welcome to Adventure Destinations</h1>
            <p className="tagline">Your Trusted Travel Partner for Unforgettable Journeys</p>
            <p className="description">
              At Adventure Destinations, we're not just another travel company - we're a team of passionate travelers 
              who believe that the best journeys are the ones that feel authentic and personal. We've been exploring 
              the world for over a decade, and we've learned that the magic happens when you step off the beaten path 
              and truly experience a place like a local. Whether you're dreaming of a romantic escape, an adrenaline-filled 
              adventure, or just some time to unwind, we're here to help you create memories that will last a lifetime.
            </p>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="why-choose-us">
          <h3>Why Choose Us?</h3>
          <div className="reasons-grid">
            {reasons.map((reason, index) => (
              <div key={index} className="reason-card">
                <div className="reason-icon">{reason.icon}</div>
                <h4>{reason.title}</h4>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Vision Tabs */}
        <div className="mission-vision">
          <div className="tabs">
            <button 
              className={`tab-btn ${activeTab === 'mission' ? 'active' : ''}`}
              onClick={() => setActiveTab('mission')}
            >
              Our Mission
            </button>
            <button 
              className={`tab-btn ${activeTab === 'vision' ? 'active' : ''}`}
              onClick={() => setActiveTab('vision')}
            >
              Our Vision
            </button>
          </div>
          
          <div className="tab-content">
            {activeTab === 'mission' && (
              <div className="mission-content">
                <h4>Our Mission</h4>
                <p>
                  Our mission is to provide exceptional travel experiences that create lasting memories. 
                  We aim to make travel stress-free and accessible for everyone by offering well-planned packages, 
                  expert recommendations, and unbeatable prices.
                </p>
              </div>
            )}
            
            {activeTab === 'vision' && (
              <div className="vision-content">
                <h4>Our Vision</h4>
                <p>
                  To be a leading travel company that inspires people to explore the world with confidence and convenience.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="testimonials-section">
          <h3>What Our Travelers Say</h3>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-content">
                  <p>"{testimonial.text}"</p>
                  <div className="rating">
                    {'⭐'.repeat(testimonial.rating)}
                  </div>
                </div>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.trip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="team-section">
          <h3>Meet Our Team</h3>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-avatar">
                  <div className="avatar-placeholder">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <h4>{member.name}</h4>
                <p className="role">{member.role}</p>
                <p className="bio">{member.bio}</p>
                <div className="favorite">
                  <span className="favorite-label">Favorite Destination:</span>
                  <span className="favorite-place">{member.favorite}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div className="services-section">
          <h3>Our Services</h3>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h4>{service.title}</h4>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        
      </div>
    </section>
  );
};

export default About;
