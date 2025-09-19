import React from 'react';
import { Card, Button } from '../UI';
import { ProjectDetails as ProjectDetailsType } from '../../types';

interface ProjectDetailsProps {
  project: ProjectDetailsType;
  onContactClick?: () => void;
  className?: string;
}

const ProjectDetails: React.FC<ProjectDetailsProps> = ({
  project,
  onContactClick,
  className = '',
}) => {
  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className={`project-details ${className}`}>
      {/* Header Section */}
      <Card className="project-header" variant="elevated">
        <div className="project-hero">
          <div className="project-info">
            <h1 className="project-name">{project.name}</h1>
            <div className="project-location">
              <span className="location-icon">📍</span>
              <span>{project.location.address}, {project.location.city}</span>
            </div>
            <p className="project-description">{project.description}</p>
          </div>
          <div className="project-pricing">
            <div className="price-main">
              <span className="price-label">Starting from</span>
              <span className="price-value">
                {formatPrice(project.pricing.startingPrice, project.pricing.currency)}
              </span>
            </div>
            {project.pricing.priceRange && (
              <div className="price-range">
                <span className="price-range-text">
                  Range: {formatPrice(project.pricing.priceRange.min, project.pricing.currency)} - {formatPrice(project.pricing.priceRange.max, project.pricing.currency)}
                </span>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Key Information Grid */}
      <div className="info-grid">
        <Card className="developer-card">
          <div className="card__header">
            <h3 className="card__title">Developer</h3>
          </div>
          <div className="card__content">
            <div className="developer-info">
              {project.developer.logo && (
                <img 
                  src={project.developer.logo} 
                  alt={project.developer.name}
                  className="developer-logo"
                />
              )}
              <div className="developer-details">
                <h4>{project.developer.name}</h4>
                {project.developer.website && (
                  <a 
                    href={project.developer.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="developer-website"
                  >
                    Visit Website
                  </a>
                )}
              </div>
            </div>
          </div>
        </Card>

        <Card className="specs-card">
          <div className="card__header">
            <h3 className="card__title">Specifications</h3>
          </div>
          <div className="card__content">
            <div className="specs-grid">
              <div className="spec-item">
                <span className="spec-label">Total Units</span>
                <span className="spec-value">{project.specifications.totalUnits}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Floors</span>
                <span className="spec-value">{project.specifications.floors}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Completion</span>
                <span className="spec-value">{formatDate(project.specifications.completionDate)}</span>
              </div>
              <div className="spec-item unit-types">
                <span className="spec-label">Unit Types</span>
                <div className="unit-type-tags">
                  {project.specifications.unitTypes.map((type, index) => (
                    <span key={index} className="unit-type-tag">{type}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Features Section */}
      <Card className="features-card">
        <div className="card__header">
          <h3 className="card__title">Features & Amenities</h3>
        </div>
        <div className="card__content">
          <div className="features-grid">
            {project.features.map((feature) => (
              <div key={feature.id} className="feature-item">
                {feature.icon && (
                  <div className="feature-icon">
                    <img src={feature.icon} alt={feature.name} />
                  </div>
                )}
                <div className="feature-details">
                  <h4 className="feature-name">{feature.name}</h4>
                  <p className="feature-description">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Contact Information */}
      <Card className="contact-card">
        <div className="card__header">
          <h3 className="card__title">Get in Touch</h3>
        </div>
        <div className="card__content">
          <div className="contact-info">
            <div className="contact-methods">
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div className="contact-details">
                  <span className="contact-label">Phone</span>
                  <a href={`tel:${project.contactInfo.phone}`} className="contact-value">
                    {project.contactInfo.phone}
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <div className="contact-details">
                  <span className="contact-label">Email</span>
                  <a href={`mailto:${project.contactInfo.email}`} className="contact-value">
                    {project.contactInfo.email}
                  </a>
                </div>
              </div>
            </div>

            {project.contactInfo.salesOffice && (
              <div className="sales-office">
                <h4>Sales Office</h4>
                <p className="office-address">{project.contactInfo.salesOffice.address}</p>
                <p className="office-hours">Hours: {project.contactInfo.salesOffice.hours}</p>
              </div>
            )}

            <div className="contact-actions">
              <Button size="lg" onClick={onContactClick}>
                Contact Developer
              </Button>
              <Button variant="outline" size="lg">
                Schedule Viewing
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ProjectDetails;
