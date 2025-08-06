import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServicesOffered = ({ services, onBookService }) => {
  const [expandedService, setExpandedService] = useState(null);

  const toggleServiceExpansion = (serviceId) => {
    setExpandedService(expandedService === serviceId ? null : serviceId);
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
      default: return 'Desconocido';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h2 className="text-2xl font-bold text-foreground mb-6">Servicios Ofrecidos</h2>
      
      <div className="space-y-4">
        {services.map((service) => (
          <div
            key={service.id}
            className="border border-border rounded-lg p-4 hover:shadow-elevation-1 transition-shadow"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Service Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
                  <div className="flex items-center gap-2 ml-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Icon
                          key={i}
                          name="Star"
                          size={14}
                          className={i < Math.floor(service.rating) ? 'text-warning fill-current' : 'text-muted-foreground'}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">({service.reviewCount})</span>
                  </div>
                </div>

                <p className="text-muted-foreground mb-3 line-clamp-2">
                  {service.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 mb-3">
                  <div className="flex items-center gap-1">
                    <Icon name="DollarSign" size={16} className="text-success" />
                    <span className="font-semibold text-foreground">{service.price}</span>
                    <span className="text-sm text-muted-foreground">/{service.unit}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <Icon name="Clock" size={16} className="text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{service.duration}</span>
                  </div>

                  <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(service.availability)}`}>
                    <div className="w-2 h-2 rounded-full bg-current"></div>
                    <span>{getAvailabilityText(service.availability)}</span>
                  </div>
                </div>

                {/* Service Features */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {service.features.map((feature, index) => (
                    <span
                      key={index}
                      className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Expanded Details */}
                {expandedService === service.id && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">¿Qué incluye?</h4>
                        <ul className="space-y-1">
                          {service.includes.map((item, index) => (
                            <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Icon name="Check" size={14} className="text-success" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Requisitos</h4>
                        <ul className="space-y-1">
                          {service.requirements.map((req, index) => (
                            <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Icon name="AlertCircle" size={14} className="text-warning" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 lg:w-48">
                <Button
                  variant="default"
                  onClick={() => onBookService(service)}
                  disabled={service.availability === 'unavailable'}
                  iconName="Calendar"
                  iconPosition="left"
                  fullWidth
                >
                  Reservar
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleServiceExpansion(service.id)}
                  iconName={expandedService === service.id ? "ChevronUp" : "ChevronDown"}
                  iconPosition="right"
                  fullWidth
                >
                  {expandedService === service.id ? 'Menos detalles' : 'Más detalles'}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {services.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Briefcase" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No hay servicios disponibles</p>
        </div>
      )}
    </div>
  );
};

export default ServicesOffered;