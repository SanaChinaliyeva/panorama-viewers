import React from 'react';
import { Card } from '../components/UI';
import { ContactForm } from '../components/Forms';
import { ContactFormData } from '../types';

const Contact: React.FC = () => {
  const handleContactSubmit = async (data: ContactFormData): Promise<void> => {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() > 0.1) { // 90% success rate for demo
          console.log('Contact form submitted:', data);
          resolve();
        } else {
          reject(new Error('Failed to submit form'));
        }
      }, 2000);
    });
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'hello@panoramamvp.com',
      description: 'Send us an email anytime'
    },
    {
      icon: '📞',
      title: 'Phone',
      value: '+1 (555) 123-4567',
      description: 'Call us during business hours'
    },
    {
      icon: '💬',
      title: 'WhatsApp',
      value: '+1 (555) 123-4567',
      description: 'Message us on WhatsApp'
    },
    {
      icon: '🏢',
      title: 'Office',
      value: '123 Business Ave, Suite 100',
      description: 'San Francisco, CA 94105'
    }
  ];

  const businessHours = [
    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
    { day: 'Sunday', hours: 'Closed' }
  ];

  return (
    <div className="contact-page">
      <div className="container">
        {/* Header */}
        <div className="contact-header">
          <h1>Get in Touch</h1>
          <p className="text-secondary">
            Have questions about our panorama viewers or need help with implementation? 
            We'd love to hear from you.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Form */}
          <div className="contact-form-section">
            <Card className="form-card">
              <div className="card__header">
                <h2 className="card__title">Send us a Message</h2>
                <p className="card__subtitle">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </div>
              <div className="card__content">
                <ContactForm onSubmit={handleContactSubmit} />
              </div>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="contact-info-section">
            <Card className="info-card">
              <div className="card__header">
                <h3 className="card__title">Contact Information</h3>
              </div>
              <div className="card__content">
                <div className="contact-methods">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="contact-method">
                      <div className="method-icon">{info.icon}</div>
                      <div className="method-details">
                        <h4>{info.title}</h4>
                        <p className="method-value">{info.value}</p>
                        <p className="method-description">{info.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="hours-card">
              <div className="card__header">
                <h3 className="card__title">Business Hours</h3>
              </div>
              <div className="card__content">
                <div className="business-hours">
                  {businessHours.map((schedule, index) => (
                    <div key={index} className="hours-row">
                      <span className="hours-day">{schedule.day}</span>
                      <span className="hours-time">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="faq-card">
              <div className="card__header">
                <h3 className="card__title">Quick Answers</h3>
              </div>
              <div className="card__content">
                <div className="faq-list">
                  <div className="faq-item">
                    <h4>What panorama formats do you support?</h4>
                    <p>We support equirectangular panoramas, cube maps, and multi-resolution formats.</p>
                  </div>
                  <div className="faq-item">
                    <h4>Can I customize the viewer appearance?</h4>
                    <p>Yes! All viewers are highly customizable with CSS and configuration options.</p>
                  </div>
                  <div className="faq-item">
                    <h4>Is mobile support included?</h4>
                    <p>Absolutely. All viewers are optimized for touch devices and responsive design.</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Additional Information */}
        <div className="contact-footer">
          <Card className="footer-card">
            <div className="card__content">
              <div className="footer-content">
                <div className="footer-section">
                  <h3>Need Immediate Help?</h3>
                  <p>
                    For urgent technical support or implementation questions, 
                    you can reach us directly via phone or WhatsApp during business hours.
                  </p>
                </div>
                <div className="footer-section">
                  <h3>Looking for Documentation?</h3>
                  <p>
                    Check out our comprehensive guides and API documentation 
                    for detailed implementation instructions and examples.
                  </p>
                </div>
                <div className="footer-section">
                  <h3>Want to See More?</h3>
                  <p>
                    Try our interactive viewer comparison to test different 
                    panorama libraries and find the perfect fit for your project.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;
