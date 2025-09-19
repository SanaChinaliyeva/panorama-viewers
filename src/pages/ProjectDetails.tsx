import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ProjectDetails as ProjectDetailsComponent, PhotoGallery } from '../components/ProjectInfo';
import { Button, Card, Modal } from '../components/UI';
import { ContactForm } from '../components/Forms';
import { ProjectDetails as ProjectDetailsType, PhotoCategory, ProjectPhoto, ContactFormData } from '../types';

// Sample project data
const sampleProject: ProjectDetailsType = {
  id: 'sample-project-1',
  name: 'Skyline Residences',
  description: 'Experience luxury living at its finest with panoramic city views, premium amenities, and modern design. These exclusive residences offer the perfect blend of comfort and sophistication in the heart of the city.',
  location: {
    address: '123 Premium Avenue',
    city: 'San Francisco, CA',
    coordinates: { lat: 37.7749, lng: -122.4194 }
  },
  developer: {
    name: 'Premium Developments Inc.',
    logo: 'https://via.placeholder.com/100x100/2563eb/ffffff?text=PD',
    website: 'https://premiumdev.com'
  },
  pricing: {
    startingPrice: 850000,
    currency: 'USD',
    priceRange: { min: 850000, max: 2500000 }
  },
  features: [
    {
      id: 'gym',
      name: 'Fitness Center',
      description: 'State-of-the-art fitness facility with modern equipment',
      icon: 'https://via.placeholder.com/40x40/10b981/ffffff?text=🏋️'
    },
    {
      id: 'pool',
      name: 'Rooftop Pool',
      description: 'Infinity pool with stunning city views',
      icon: 'https://via.placeholder.com/40x40/3b82f6/ffffff?text=🏊'
    },
    {
      id: 'concierge',
      name: '24/7 Concierge',
      description: 'Round-the-clock concierge and security services',
      icon: 'https://via.placeholder.com/40x40/8b5cf6/ffffff?text=🛎️'
    },
    {
      id: 'parking',
      name: 'Valet Parking',
      description: 'Secure underground parking with valet service',
      icon: 'https://via.placeholder.com/40x40/f59e0b/ffffff?text=🚗'
    },
    {
      id: 'garden',
      name: 'Sky Garden',
      description: 'Beautiful landscaped garden spaces on multiple levels',
      icon: 'https://via.placeholder.com/40x40/10b981/ffffff?text=🌿'
    },
    {
      id: 'lounge',
      name: 'Resident Lounge',
      description: 'Elegant lounge area for relaxation and socializing',
      icon: 'https://via.placeholder.com/40x40/6366f1/ffffff?text=🛋️'
    }
  ],
  specifications: {
    totalUnits: 150,
    floors: 25,
    completionDate: '2025-06-01',
    unitTypes: ['Studio', '1BR', '2BR', '3BR', 'Penthouse']
  },
  photos: [],
  panoramas: ['living-room', 'kitchen'],
  contactInfo: {
    phone: '+1 (555) 123-4567',
    email: 'info@skylineresidences.com',
    salesOffice: {
      address: '456 Sales Center Blvd, San Francisco, CA 94105',
      hours: 'Mon-Sat: 9AM-7PM, Sun: 11AM-5PM'
    }
  }
};

// Sample photo categories and photos
const sampleCategories: PhotoCategory[] = [
  { id: 'exterior', name: 'Exterior', description: 'Building exterior and surroundings', order: 1 },
  { id: 'interior', name: 'Interior', description: 'Unit interiors and layouts', order: 2 },
  { id: 'amenities', name: 'Amenities', description: 'Building amenities and facilities', order: 3 },
  { id: 'views', name: 'Views', description: 'City and surrounding views', order: 4 }
];

const samplePhotos: ProjectPhoto[] = [
  {
    id: 'ext-1',
    url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
    thumbnailUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400',
    title: 'Building Facade',
    description: 'Modern architectural design with glass and steel',
    category: sampleCategories[0],
    captureDate: '2024-01-15',
    tags: ['architecture', 'modern', 'facade']
  },
  {
    id: 'int-1',
    url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
    thumbnailUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
    title: 'Living Room',
    description: 'Spacious living area with modern furnishings',
    category: sampleCategories[1],
    captureDate: '2024-01-16',
    tags: ['living room', 'modern', 'spacious']
  },
  {
    id: 'int-2',
    url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
    thumbnailUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400',
    title: 'Modern Kitchen',
    description: 'Fully equipped kitchen with premium appliances',
    category: sampleCategories[1],
    captureDate: '2024-01-16',
    tags: ['kitchen', 'appliances', 'modern']
  },
  {
    id: 'am-1',
    url: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800',
    thumbnailUrl: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400',
    title: 'Rooftop Pool',
    description: 'Infinity pool with city skyline views',
    category: sampleCategories[2],
    captureDate: '2024-01-17',
    tags: ['pool', 'rooftop', 'amenities']
  },
  {
    id: 'view-1',
    url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800',
    thumbnailUrl: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400',
    title: 'City Views',
    description: 'Panoramic city skyline from upper floors',
    category: sampleCategories[3],
    captureDate: '2024-01-18',
    tags: ['views', 'city', 'skyline']
  }
];

const ProjectDetailsPage: React.FC = () => {
  const { id: _id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<'overview' | 'gallery'>('overview');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // In a real app, you would fetch project data based on the ID
  const project = { ...sampleProject, photos: samplePhotos };

  const handleContactSubmit = async (data: ContactFormData): Promise<void> => {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() > 0.1) {
          console.log('Contact form submitted:', data);
          resolve();
        } else {
          reject(new Error('Failed to submit form'));
        }
      }, 2000);
    });
  };

  const handleContactClick = () => {
    setIsContactModalOpen(true);
  };

  const handleModalClose = () => {
    setIsContactModalOpen(false);
  };

  return (
    <div className="project-details-page">
      <div className="container">
        {/* Navigation Tabs */}
        <div className="project-nav">
          <div className="nav-tabs">
            <button
              className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Project Overview
            </button>
            <button
              className={`nav-tab ${activeTab === 'gallery' ? 'active' : ''}`}
              onClick={() => setActiveTab('gallery')}
            >
              Photo Gallery ({project.photos.length})
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'overview' && (
            <div className="overview-tab">
              <ProjectDetailsComponent
                project={project}
                onContactClick={handleContactClick}
              />
            </div>
          )}

          {activeTab === 'gallery' && (
            <div className="gallery-tab">
              <PhotoGallery
                photos={project.photos}
                categories={sampleCategories}
              />
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <Card className="quick-actions-card">
          <div className="card__content">
            <div className="quick-actions">
              <div className="action-info">
                <h3>Interested in this project?</h3>
                <p>Get in touch with our sales team for more information, pricing, and to schedule a viewing.</p>
              </div>
              <div className="action-buttons">
                <Button size="lg" onClick={handleContactClick}>
                  Contact Sales Team
                </Button>
                <Button variant="outline" size="lg">
                  Schedule Viewing
                </Button>
                <Button variant="ghost" size="lg">
                  Download Brochure
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Contact Modal */}
      <Modal
        isOpen={isContactModalOpen}
        onClose={handleModalClose}
        title="Contact Sales Team"
        size="lg"
      >
        <div className="contact-modal-content">
          <p className="modal-description">
            Fill out the form below and our sales team will get back to you within 24 hours 
            with detailed information about {project.name}.
          </p>
          <ContactForm
            onSubmit={handleContactSubmit}
            projectId={project.id}
          />
        </div>
      </Modal>
    </div>
  );
};

export default ProjectDetailsPage;
