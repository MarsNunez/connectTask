import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const QuickViewModal = ({ service, isOpen, onClose, onBooking, onMessage }) => {
  if (!isOpen || !service) return null;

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
      case 'available': return 'Disponible ahora';
      case 'busy': return 'Ocupado hasta mañana';
      case 'unavailable': return 'No disponible';
      default: return 'Sin especificar';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-300 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Vista rápida</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          {/* Image Gallery */}
          <div className="relative h-64 overflow-hidden">
            <Image
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover"
            />
            
            {/* Availability Badge */}
            <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-medium ${getAvailabilityColor(service.availability)}`}>
              {getAvailabilityText(service.availability)}
            </div>

            {/* Verification Badge */}
            {service.isVerified && (
              <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                <Icon name="CheckCircle" size={14} />
                <span>Verificado</span>
              </div>
            )}
          </div>

          <div className="p-6">
            {/* Service Info */}
            <div className="mb-6">
              <h3 className="text-xl font-bold text-foreground mb-2">
                {service.title}
              </h3>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-muted rounded-full overflow-hidden">
                    <Image
                      src={service.providerAvatar}
                      alt={service.providerName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">
                      {service.providerName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Proveedor de servicios
                    </p>
                  </div>
                </div>
              </div>

              {/* Rating and Stats */}
              <div className="flex items-center space-x-6 mb-4">
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={16} className="text-yellow-400 fill-current" />
                  <span className="font-medium text-foreground">
                    {service.rating}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    ({service.reviewCount} reseñas)
                  </span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Icon name="MapPin" size={14} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    {service.location} • {service.distance} km
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-baseline space-x-2 mb-6">
                <span className="text-2xl font-bold text-foreground">
                  €{service.startingPrice}
                </span>
                <span className="text-sm text-muted-foreground">
                  precio inicial
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h4 className="font-semibold text-foreground mb-2">Descripción</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description || `Servicio profesional de ${service.title.toLowerCase()} con experiencia comprobada. Ofrecemos calidad garantizada y atención personalizada para satisfacer todas sus necesidades.`}
              </p>
            </div>

            {/* Services Included */}
            <div className="mb-6">
              <h4 className="font-semibold text-foreground mb-3">Servicios incluidos</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(service.servicesIncluded || [
                  'Evaluación inicial gratuita',
                  'Materiales básicos incluidos',
                  'Limpieza posterior',
                  'Garantía de satisfacción'
                ]).map((item, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Icon name="Check" size={14} className="text-success" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags */}
            {service.tags && service.tags.length > 0 && (
              <div className="mb-6">
                <h4 className="font-semibold text-foreground mb-3">Especialidades</h4>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Response Time */}
            {service.responseTime && (
              <div className="mb-6">
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Tiempo de respuesta típico: {service.responseTime}
                  </span>
                </div>
              </div>
            )}

            {/* Recent Reviews */}
            <div className="mb-6">
              <h4 className="font-semibold text-foreground mb-3">Reseñas recientes</h4>
              <div className="space-y-3">
                {(service.recentReviews || [
                  {
                    id: 1,
                    author: 'María González',
                    rating: 5,
                    comment: 'Excelente servicio, muy profesional y puntual.',
                    date: '2025-01-15'
                  },
                  {
                    id: 2,
                    author: 'Carlos Ruiz',
                    rating: 4,
                    comment: 'Buen trabajo, lo recomiendo.',
                    date: '2025-01-10'
                  }
                ]).slice(0, 2).map((review) => (
                  <div key={review.id} className="border border-border rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-foreground text-sm">
                        {review.author}
                      </span>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Icon
                            key={i}
                            name="Star"
                            size={12}
                            className={i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={() => onMessage(service)}
              iconName="MessageCircle"
              iconSize={16}
              className="flex-1"
            >
              Enviar mensaje
            </Button>
            <Button
              onClick={() => onBooking(service)}
              iconName="Calendar"
              iconSize={16}
              className="flex-1"
            >
              Reservar ahora
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;