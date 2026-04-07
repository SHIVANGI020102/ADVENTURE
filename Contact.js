import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import './Contact.css';

const Contact = () => {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [selectedPackage, setSelectedPackage] = useState(null);

  const packageId = searchParams.get('package');

  const travelPackages = [
    { id: 1, name: 'Epic Kerala - Mega Price Drop Sale', price: 12999 },
    { id: 2, name: 'All-Inclusive 4N Holiday', price: 15999 },
    { id: 3, name: 'Andaman Bliss - Special Offer', price: 18999 },
    { id: 4, name: 'Kashmir Paradise - Winter Special', price: 21999 },
    { id: 5, name: 'Italy - Rome & Venice', price: 17999 },
    { id: 6, name: 'Dubai - City & Desert Safari', price: 13999 }
  ];

  useEffect(() => {
    if (packageId) {
      const pkg = travelPackages.find(p => p.id === parseInt(packageId));
      if (pkg) {
        setSelectedPackage(pkg);
        setFormData(prev => ({
          ...prev,
          message: `I'm interested in booking the ${pkg.name} package ($${pkg.price} per person).`
        }));
      }
    }
  }, [packageId]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    } else if (formData.name.length > 50) {
      newErrors.name = 'Name must be less than 50 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.country.trim()) {
      newErrors.country = 'Please select a country';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    } else if (formData.message.length > 500) {
      newErrors.message = 'Message must be less than 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('sending...');

    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      let message = `Hey ${formData.name}!\n\nThanks so much for reaching out to us! We're really excited to help you plan your next adventure.\n\n`;
      message += `We've received your message and one of our travel experts (probably Sarah or Amit) will get back to you within 24 hours.\n\n`;
      message += `Here's what you shared with us:\n`;
      message += `📧 Email: ${formData.email}\n`;
      message += `🌍 Country: ${formData.country}\n`;
      message += `💬 Message: ${formData.message}`;
      
      if (selectedPackage) {
        message += `\n\n🎯 Selected Package: ${selectedPackage.name}\n💰 Package Price: $${selectedPackage.price} per person`;
        message += `\n\nGreat choice! This is one of our most popular packages and we can't wait to tell you more about it.`;
      }
      
      message += `\n\nTalk to you soon!\nThe Adventure Destinations Team 🌎✈️`;
      
      setSubmitStatus('success');
      alert(message);
      
     
      setFormData({
        name: '',
        email: '',
        country: '',
        message: selectedPackage ? `Hi! I'm interested in the ${selectedPackage.name} package ($${selectedPackage.price} per person).` : ''
      });
      setErrors({});
      setSelectedPackage(null);
      
    } catch (error) {
      setSubmitStatus('error');
      alert('Oops! Something went wrong while sending your message. Please try again or give us a call directly at +91 8700808466. We\'re here to help!');
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(''), 5000);
    }
  };

  return (
    <section className="section contact">
      <div className="container">
        
        <div className="contact-content">
          <div className="contact-form-container">
            {selectedPackage && (
              <div className="selected-package-notice">
                <h3>🎉 Great Choice!</h3>
                <p><strong>{selectedPackage.name}</strong></p>
                <p>Price: <span className="package-price-highlight">${selectedPackage.price}</span> per person</p>
                <p>Tell us a bit more about yourself and we'll get back to you with all the details!</p>
              </div>
            )}
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Your Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="NAME "
                  className={errors.name ? 'error' : ''}
                  maxLength={50}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
                <span className="char-counter">
                  {formData.name.length}/50
                </span>
              </div>
              <div className="form-group">
                <label htmlFor="email">Your Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="e-mail"
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="country">Where are you traveling from? *</label>
                <select
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  className={errors.country ? 'error' : ''}
                >
                  <option value="">Select your country</option>
                  <option value="India">India</option>
                  <option value="USA">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                  <option value="Japan">Japan</option>
                  <option value="Germany">Germany</option>
                  <option value="France">France</option>
                  <option value="Other">Other</option>
                </select>
                {errors.country && <span className="error-message">{errors.country}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="message">Tell us about your travel dreams! *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="What kind of adventure are you looking for? Any special interests or must-see places?"
                  className={errors.message ? 'error' : ''}
                  maxLength={500}
                ></textarea>
                {errors.message && <span className="error-message">{errors.message}</span>}
                <span className="char-counter">
                  {formData.message.length}/500
                  <span className={formData.message.length > 450 ? 'warning' : ''}>
                    {formData.message.length > 450 && ' (Almost there!)'}
                  </span>
                </span>
              </div>
              
              <div className="submit-status">
                {submitStatus && (
                  <div className={`submit-status show ${submitStatus}`}>
                    {submitStatus === 'sending...' && 'Sending your message...'}
                    {submitStatus === 'success' && '✓ Message sent successfully!'}
                    {submitStatus === 'error' && '✗ Error sending message. Please try again.'}
                  </div>
                )}
              </div>
              
              <button 
                type="submit" 
                className={`btn contact-btn ${isSubmitting ? 'loading' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
          <div className="contact-info">
            <div className="info-item">
              <div className="info-icon">
                <i className="icon-email">✉</i>
              </div>
              <div className="info-content">
                <h4>Email</h4>
                <p>info@adventure.com</p>
                <p>support@adventure.com</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">
                <i className="icon-phone">📞</i>
              </div>
              <div className="info-content">
                <h4>Phone</h4>
                <p> +91 8700808466</p>
                <p>+91 9818011111</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">
                <i className="icon-location">📍</i>
              </div>
              <div className="info-content">
                <h4>Location</h4>
                <p>123 Adventure Street</p>
                <p>NEW DELHI, TB 10001</p>
                <p>India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
