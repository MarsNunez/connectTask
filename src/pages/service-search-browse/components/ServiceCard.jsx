import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ServiceCard = ({ service, onQuickView, onBooking, onMessage }) => {
  const [isFavorite, setIsFavorite] = useState(service.isFavorite || false);

  const handleFavoriteToggle = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const getAvailabilityColor = (status) => {
    switch (status) {
      case 'available': return 'text-success bg-success/10';
      case 'busy': return 'text-warning bg-warning/10';
      case 'unavailable': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getAvailabilityText = (status) => {
    switch (status) {
      case 'available': return 'Disponible';
      case 'busy': return 'Ocupado';
      case 'unavailable': return 'No disponible';
      default: return 'Sin especificar';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-elevation-1 hover:shadow-elevation-2 transition-all duration-200">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
        
        {/* Favorite Button */}
        <button
          onClick={handleFavoriteToggle}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-elevation-1 hover:bg-white transition-colors"
        >
          <Icon
            name="Heart"
            size={16}
            className={isFavorite ? 'text-secondary fill-current' : 'text-muted-foreground'}
          />
        </button>

        {/* Availability Badge */}
        <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(service.availability)}`}>
          {getAvailabilityText(service.availability)}
        </div>

        {/* Verification Badge */}
        {service.isVerified && (
          <div className="absolute bottom-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
            <Icon name="CheckCircle" size={12} />
            <span>Verificado</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground text-sm line-clamp-2 mb-1">
              {service.title}
            </h3>
            <p className="text-xs text-muted-foreground">
              por {service.providerName}
            </p>
          </div>
        </div>

        {/* Rating and Reviews */}
        <div className="flex items-center space-x-2 mb-3">
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={14} className="text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-foreground">
              {service.rating}
            </span>
          </div>
          <span className="text-xs text-muted-foreground">
            ({service.reviewCount} reseñas)
          </span>
          {service.responseTime && (
            <>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-muted-foreground">
                Responde en {service.responseTime}
              </span>
            </>
          )}
        </div>

        {/* Location and Distance */}
        <div className="flex items-center space-x-1 mb-3">
          <Icon name="MapPin" size={12} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            {service.location} • {service.distance} km
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline space-x-1 mb-4">
          <span className="text-lg font-bold text-foreground">
            €{service.startingPrice}
          </span>
          <span className="text-xs text-muted-foreground">
            desde
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onQuickView(service)}
            className="flex-1"
          >
            Ver detalles
          </Button>
          <Button
            size="sm"
            onClick={() => onBooking(service)}
            className="flex-1"
          >
            Reservar
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onMessage(service)}
            iconName="MessageCircle"
            iconSize={14}
            className="text-xs"
          >
            Mensaje
          </Button>
          
          <div className="flex items-center space-x-2">
            {service.tags && service.tags.slice(0, 2).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;