import React, { useState, useMemo } from 'react';
import { Card, Button, Modal } from '../UI';
import { ProjectPhoto, PhotoCategory } from '../../types';

interface PhotoGalleryProps {
  photos: ProjectPhoto[];
  categories: PhotoCategory[];
  className?: string;
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  photos,
  categories,
  className = '',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<ProjectPhoto | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Sort categories by order
  const sortedCategories = useMemo(() => {
    return [...categories].sort((a, b) => a.order - b.order);
  }, [categories]);

  // Filter photos by selected category
  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'all') {
      return photos;
    }
    return photos.filter(photo => photo.category.id === selectedCategory);
  }, [photos, selectedCategory]);

  // Group photos by category for display
  const photosByCategory = useMemo(() => {
    const grouped: Record<string, ProjectPhoto[]> = {};
    filteredPhotos.forEach(photo => {
      const categoryId = photo.category.id;
      if (!grouped[categoryId]) {
        grouped[categoryId] = [];
      }
      grouped[categoryId].push(photo);
    });
    return grouped;
  }, [filteredPhotos]);

  const handlePhotoClick = (photo: ProjectPhoto) => {
    setSelectedPhoto(photo);
    const photoIndex = filteredPhotos.findIndex(p => p.id === photo.id);
    setCurrentImageIndex(photoIndex);
  };

  const handleCloseModal = () => {
    setSelectedPhoto(null);
  };

  const handlePrevImage = () => {
    const newIndex = currentImageIndex > 0 ? currentImageIndex - 1 : filteredPhotos.length - 1;
    setCurrentImageIndex(newIndex);
    setSelectedPhoto(filteredPhotos[newIndex]);
  };

  const handleNextImage = () => {
    const newIndex = currentImageIndex < filteredPhotos.length - 1 ? currentImageIndex + 1 : 0;
    setCurrentImageIndex(newIndex);
    setSelectedPhoto(filteredPhotos[newIndex]);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getCategoryPhotoCount = (categoryId: string) => {
    return photos.filter(photo => photo.category.id === categoryId).length;
  };

  return (
    <div className={`photo-gallery ${className}`}>
      {/* Category Filter */}
      <Card className="filter-card">
        <div className="card__header">
          <h3 className="card__title">Photo Gallery</h3>
          <p className="card__subtitle">
            Browse through {photos.length} photos across {categories.length} categories
          </p>
        </div>
        <div className="card__content">
          <div className="category-filters">
            <Button
              variant={selectedCategory === 'all' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
              className="category-button"
            >
              All Photos ({photos.length})
            </Button>
            {sortedCategories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="category-button"
              >
                {category.name} ({getCategoryPhotoCount(category.id)})
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Photo Grid */}
      <div className="photos-section">
        {selectedCategory === 'all' ? (
          // Show photos grouped by category
          sortedCategories.map((category) => {
            const categoryPhotos = photosByCategory[category.id];
            if (!categoryPhotos || categoryPhotos.length === 0) return null;

            return (
              <Card key={category.id} className="category-section">
                <div className="card__header">
                  <h4 className="card__title">{category.name}</h4>
                  {category.description && (
                    <p className="card__subtitle">{category.description}</p>
                  )}
                </div>
                <div className="card__content">
                  <div className="photo-grid">
                    {categoryPhotos.map((photo) => (
                      <div
                        key={photo.id}
                        className="photo-item"
                        onClick={() => handlePhotoClick(photo)}
                      >
                        <div className="photo-container">
                          <img
                            src={photo.thumbnailUrl}
                            alt={photo.title}
                            className="photo-thumbnail"
                            loading="lazy"
                          />
                          <div className="photo-overlay">
                            <div className="photo-info">
                              <h5 className="photo-title">{photo.title}</h5>
                              <p className="photo-date">{formatDate(photo.captureDate)}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })
        ) : (
          // Show filtered photos in a single grid
          <Card className="photos-card">
            <div className="card__header">
              <h4 className="card__title">
                {categories.find(c => c.id === selectedCategory)?.name || 'Photos'}
              </h4>
              <p className="card__subtitle">
                {filteredPhotos.length} photo{filteredPhotos.length !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="card__content">
              <div className="photo-grid">
                {filteredPhotos.map((photo) => (
                  <div
                    key={photo.id}
                    className="photo-item"
                    onClick={() => handlePhotoClick(photo)}
                  >
                    <div className="photo-container">
                      <img
                        src={photo.thumbnailUrl}
                        alt={photo.title}
                        className="photo-thumbnail"
                        loading="lazy"
                      />
                      <div className="photo-overlay">
                        <div className="photo-info">
                          <h5 className="photo-title">{photo.title}</h5>
                          <p className="photo-date">{formatDate(photo.captureDate)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Lightbox Modal */}
      <Modal
        isOpen={!!selectedPhoto}
        onClose={handleCloseModal}
        size="xl"
        className="photo-modal"
        showCloseButton={false}
      >
        {selectedPhoto && (
          <div className="lightbox">
            <div className="lightbox-header">
              <div className="lightbox-info">
                <h3 className="lightbox-title">{selectedPhoto.title}</h3>
                <p className="lightbox-meta">
                  {selectedPhoto.category.name} • {formatDate(selectedPhoto.captureDate)}
                </p>
              </div>
              <div className="lightbox-controls">
                <span className="image-counter">
                  {currentImageIndex + 1} of {filteredPhotos.length}
                </span>
                <Button variant="ghost" size="sm" onClick={handleCloseModal}>
                  ✕
                </Button>
              </div>
            </div>
            
            <div className="lightbox-content">
              <Button
                variant="ghost"
                className="nav-button nav-prev"
                onClick={handlePrevImage}
                disabled={filteredPhotos.length <= 1}
              >
                ‹
              </Button>
              
              <div className="lightbox-image-container">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.title}
                  className="lightbox-image"
                />
              </div>
              
              <Button
                variant="ghost"
                className="nav-button nav-next"
                onClick={handleNextImage}
                disabled={filteredPhotos.length <= 1}
              >
                ›
              </Button>
            </div>

            {selectedPhoto.description && (
              <div className="lightbox-footer">
                <p className="photo-description">{selectedPhoto.description}</p>
                {selectedPhoto.tags && selectedPhoto.tags.length > 0 && (
                  <div className="photo-tags">
                    {selectedPhoto.tags.map((tag, index) => (
                      <span key={index} className="photo-tag">#{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default PhotoGallery;
