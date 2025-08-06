import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LocationMap = ({ provider }) => {
  const [showFullMap, setShowFullMap] = useState(false);

  const serviceAreas = [
    { name: 'Centro de Madrid', distance: '0-5 km', price: 'Sin costo adicional' },
    { name: 'Zona Norte', distance: '5-15 km', price: '+€10 por desplazamiento' },
    { name: 'Zona Sur', distance: '5-15 km', price: '+€10 por desplazamiento' },
    { name: 'Zona Este', distance: '15-25 km', price: '+€20 por desplazamiento' },
    { name: 'Zona Oeste', distance: '15-25 km', price: '+€20 por desplazamiento' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h2 className="text-2xl font-bold text-foreground mb-6">Ubicación y Área de Servicio</h2>
      
      {/* Map Container */}
      <div className={`relative bg-muted rounded-lg overflow-hidden mb-6 ${showFullMap ? 'h-96' : 'h-64'}`}>
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Ubicación del proveedor"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${provider.coordinates.lat},${provider.coordinates.lng}&z=12&output=embed`}
          className="border-0"
        />
        
        {/* Map Overlay Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <Button
            variant="secondary"
            size="icon"
            onClick={() => setShowFullMap(!showFullMap)}
            className="bg-card/90 backdrop-blur-sm"
          >
            <Icon name={showFullMap ? "Minimize2" : "Maximize2"} size={16} />
          </Button>
        </div>
      </div>

      {/* Location Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-3">Información de ubicación</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Icon name="MapPin" size={20} className="text-primary mt-0.5" />
              <div>
                <p className="font-medium text-foreground">{provider.address}</p>
                <p className="text-sm text-muted-foreground">{provider.city}, {provider.country}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Icon name="Navigation" size={20} className="text-success" />
              <div>
                <p className="font-medium text-foreground">Radio de servicio</p>
                <p className="text-sm text-muted-foreground">Hasta {provider.serviceRadius} km</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Icon name="Car" size={20} className="text-accent" />
              <div>
                <p className="font-medium text-foreground">Transporte</p>
                <p className="text-sm text-muted-foreground">{provider.transportMethod}</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-foreground mb-3">Tiempo de respuesta</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Icon name="Clock" size={20} className="text-warning" />
              <div>
                <p className="font-medium text-foreground">Respuesta promedio</p>
                <p className="text-sm text-muted-foreground">{provider.responseTime}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Icon name="Calendar" size={20} className="text-primary" />
              <div>
                <p className="font-medium text-foreground">Disponibilidad</p>
                <p className="text-sm text-muted-foreground">{provider.availability}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Icon name="Zap" size={20} className="text-success" />
              <div>
                <p className="font-medium text-foreground">Servicio de emergencia</p>
                <p className="text-sm text-muted-foreground">
                  {provider.emergencyService ? 'Disponible 24/7' : 'No disponible'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service Areas */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-3">Áreas de servicio y tarifas</h3>
        <div className="space-y-3">
          {serviceAreas.map((area, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-muted rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <div>
                  <p className="font-medium text-foreground">{area.name}</p>
                  <p className="text-sm text-muted-foreground">{area.distance}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{area.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact for Custom Areas */}
      <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-start gap-3">
          <Icon name="Info" size={20} className="text-primary mt-0.5" />
          <div>
            <p className="font-medium text-foreground mb-1">¿Necesitas servicio fuera de estas áreas?</p>
            <p className="text-sm text-muted-foreground mb-3">
              Contacta directamente para consultar disponibilidad y tarifas especiales para ubicaciones más alejadas.
            </p>
            <Button
              variant="outline"
              size="sm"
              iconName="MessageCircle"
              iconPosition="left"
            >
              Consultar disponibilidad
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationMap;