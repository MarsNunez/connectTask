import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PortfolioGallery = ({ portfolio }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentFilter, setCurrentFilter] = useState('all');

  const categories = ['all', ...new Set(portfolio.map(item => item.category))];
  
  const filteredPortfolio = currentFilter === 'all' 
    ? portfolio 
    : portfolio.filter(item => item.category === currentFilter);

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    const currentIndex = filteredPortfolio.findIndex(item => item.id === selectedImage.id);
    let newIndex;
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % filteredPortfolio.length;
    } else {
      newIndex = currentIndex === 0 ? filteredPortfolio.length - 1 : currentIndex - 1;
    }
    
    setSelectedImage(filteredPortfolio[newIndex]);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-foreground">Portafolio</h2>
        
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={currentFilter === category ? "default" : "outline"}
              size="sm"
              onClick={() => setCurrentFilter(category)}
            >
              {category === 'all' ? 'Todos' : category}
            </Button>
          ))}
        </div>
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPortfolio.map((item) => (
          <div
            key={item.id}
            className="group relative bg-muted rounded-lg overflow-hidden cursor-pointer hover:shadow-elevation-2 transition-all duration-300"
            onClick={() => openLightbox(item)}
          >
            <div className="aspect-square overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Icon name="ZoomIn" size={24} className="text-white" />
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <h3 className="font-semibold text-foreground mb-1 line-clamp-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{item.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                  {item.category}
                </span>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Icon name="Calendar" size={12} />
                  <span>{item.date}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPortfolio.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Image" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No hay proyectos en esta categoría</p>
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 z-300 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full bg-card rounded-lg overflow-hidden">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
            >
              <Icon name="X" size={20} />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={() => navigateImage('prev')}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
            >
              <Icon name="ChevronLeft" size={20} />
            </button>
            
            <button
              onClick={() => navigateImage('next')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
            >
              <Icon name="ChevronRight" size={20} />
            </button>

            {/* Image */}
            <div className="max-h-[70vh] overflow-hidden">
              <Image
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Info */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-2">{selectedImage.title}</h3>
              <p className="text-muted-foreground mb-4">{selectedImage.description}</p>
              <div className="flex items-center justify-between">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                  {selectedImage.category}
                </span>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon name="Calendar" size={16} />
                  <span>{selectedImage.date}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortfolioGallery;