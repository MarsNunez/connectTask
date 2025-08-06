import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MapView = ({ services, isVisible, onServiceSelect, onClose }) => {
  const [selectedService, setSelectedService] = useState(null);

  // Mock coordinates for Madrid area
  const mapCenter = { lat: 40.4168, lng: -3.7038 };

  const handleServiceClick = (service) => {
    setSelectedService(service);
    onServiceSelect(service);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-card z-300 lg:relative lg:inset-auto lg:z-auto">
      {/* Header - Mobile only */}
      <div className="flex items-center justify-between p-4 border-b border-border lg:hidden">
        <h2 className="text-lg font-semibold text-foreground">Mapa de servicios</h2>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <Icon name="X" size={20} />
        </Button>
      </div>

      {/* Map Container */}
      <div className="relative h-full lg:h-96">
        {/* Google Maps Iframe */}
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Mapa de servicios en Madrid"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${mapCenter.lat},${mapCenter.lng}&z=12&output=embed`}
          className="border-0"
        />

        {/* Service Markers Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {services.slice(0, 10).map((service, index) => {
            // Mock positioning for demonstration
            const positions = [
              { top: '20%', left: '30%' },
              { top: '35%', left: '45%' },
              { top: '50%', left: '25%' },
              { top: '25%', left: '60%' },
              { top: '60%', left: '40%' },
              { top: '40%', left: '70%' },
              { top: '70%', left: '30%' },
              { top: '30%', left: '80%' },
              { top: '80%', left: '50%' },
              { top: '15%', left: '75%' }
            ];

            const position = positions[index] || { top: '50%', left: '50%' };

            return (
              <div
                key={service.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
                style={{ top: position.top, left: position.left }}
              >
                <button
                  onClick={() => handleServiceClick(service)}
                  className={`relative w-10 h-10 rounded-full shadow-elevation-2 transition-all hover:scale-110 ${
                    selectedService?.id === service.id
                      ? 'bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2'
                      : 'bg-card text-foreground hover:bg-primary hover:text-primary-foreground'
                  }`}
                >
                  <span className="text-xs font-bold">
                    €{service.startingPrice}
                  </span>
                  
                  {/* Service info popup */}
                  {selectedService?.id === service.id && (
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 bg-popover border border-border rounded-lg shadow-elevation-3 p-3">
                      <div className="flex items-start space-x-3">
                        <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.src = '/assets/images/no_image.png';
                            }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-popover-foreground text-sm line-clamp-2 mb-1">
                            {service.title}
                          </h4>
                          <p className="text-xs text-muted-foreground mb-2">
                            {service.providerName}
                          </p>
                          <div className="flex items-center space-x-2 mb-2">
                            <div className="flex items-center space-x-1">
                              <Icon name="Star" size={12} className="text-yellow-400 fill-current" />
                              <span className="text-xs font-medium">
                                {service.rating}
                              </span>
                            </div>
                            <span className="text-xs text-muted-foreground">
                              ({service.reviewCount})
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-popover-foreground">
                              €{service.startingPrice}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {service.distance} km
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Arrow pointing to marker */}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-popover"></div>
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Map Controls */}
        <div className="absolute top-4 right-4 space-y-2">
          <Button
            variant="outline"
            size="icon"
            className="bg-card shadow-elevation-2"
            onClick={() => console.log('Zoom in')}
          >
            <Icon name="Plus" size={16} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="bg-card shadow-elevation-2"
            onClick={() => console.log('Zoom out')}
          >
            <Icon name="Minus" size={16} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="bg-card shadow-elevation-2"
            onClick={() => console.log('My location')}
          >
            <Icon name="Navigation" size={16} />
          </Button>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-card border border-border rounded-lg p-3 shadow-elevation-2">
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
              <span className="text-xs text-primary-foreground font-bold">€</span>
            </div>
            <span className="text-muted-foreground">Precio inicial</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;