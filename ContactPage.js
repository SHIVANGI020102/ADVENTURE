import React from 'react';
import Contact from '../components/Contact';
import './Pages.css';

const ContactPage = () => {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>Get in touch with our travel experts</p>
      </div>
      <Contact />
    </div>
  );
};

export default ContactPage;
