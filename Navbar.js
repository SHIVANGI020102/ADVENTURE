import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getActiveSection = () => {
    const path = location.pathname;
    if (path === '/' || path === '/home') return 'home';
    if (path === '/events') return 'events';
    if (path === '/explore') return 'explore';
    if (path === '/tours') return 'explore';
    if (path === '/packages') return 'packages';
    if (path === '/about') return 'about';
    if (path === '/contact') return 'contact';
    return 'home';
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="navbar-content">
          <div className="logo">
            <h2>ADVENTURE</h2>
          </div>
          <ul className="nav-menu">
            <li className="nav-item">
              <Link 
                to="/"
                className={`nav-link ${getActiveSection() === 'home' ? 'active' : ''}`}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/events"
                className={`nav-link ${getActiveSection() === 'events' ? 'active' : ''}`}
              >
                Events
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/explore"
                className={`nav-link ${getActiveSection() === 'explore' ? 'active' : ''}`}
              >
                Explore
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/packages"
                className={`nav-link ${getActiveSection() === 'packages' ? 'active' : ''}`}
              >
                Packages
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/about"
                className={`nav-link ${getActiveSection() === 'about' ? 'active' : ''}`}
              >
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/contact"
                className={`nav-link ${getActiveSection() === 'contact' ? 'active' : ''}`}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
