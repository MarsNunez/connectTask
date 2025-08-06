import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PreviewStep = ({ formData, onPrevious, onPublish, isPublishing }) => {
  const [showFullDescription, setShowFullDescription] = useState(false);

  const getCategoryLabel = (value) => {
    const categories = {
      'limpieza': 'Limpieza del Hogar',
      'fontaneria': 'Fontanería',
      'electricidad': 'Electricidad',
      'jardineria': 'Jardinería',
      'pintura': 'Pintura',
      'carpinteria': 'Carpintería',
      'mudanzas': 'Mudanzas',
      'reparaciones': 'Reparaciones Generales',
      'tutoria': 'Tutoría',
      'cuidado-mascotas': 'Cuidado de Mascotas',
      'delivery': 'Delivery y Mensajería',
      'eventos': 'Organización de Eventos'
    };
    return categories[value] || value;
  };

  const getPricingDisplay = () => {
    if (formData.pricingType === 'hourly') {
      return `€${formData.hourlyRate}/hora`;
    } else if (formData.pricingType === 'fixed') {
      return `€${formData.fixedPrice} precio fijo`;
    } else if (formData.pricingType === 'package') {
      return `Desde €${formData.basicPackage || '0'}`;
    }
    return 'Precio a consultar';
  };

  const getAvailabilityDisplay = () => {
    const dayNames = {
      'monday': 'Lun',
      'tuesday': 'Mar',
      'wednesday': 'Mié',
      'thursday': 'Jue',
      'friday': 'Vie',
      'saturday': 'Sáb',
      'sunday': 'Dom'
    };
    
    if (!formData.availability || formData.availability.length === 0) {
      return 'Disponibilidad a consultar';
    }
    
    const days = formData.availability.map(day => dayNames[day]).join(', ');
    const timeRange = formData.startTime && formData.endTime 
      ? ` ${formData.startTime} - ${formData.endTime}`
      : '';
    
    return `${days}${timeRange}`;
  };

  const mockProviderData = {
    name: "Carlos Rodríguez",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    rating: 4.8,
    reviewCount: 127,
    completedJobs: 89,
    responseTime: "2 horas",
    memberSince: "2022"
  };

  return (
    <div className="space-y-6">
      {/* Preview Header */}
      <div className="bg-muted p-4 rounded-lg">
        <div className="flex items-center space-x-3 mb-3">
          <Icon name="Eye" size={20} className="text-primary" />
          <h3 className="font-semibold text-foreground">Vista Previa del Servicio</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Así es como verán tu servicio los clientes potenciales
        </p>
      </div>

      {/* Service Card Preview */}
      <div className="bg-card border border-border rounded-lg shadow-elevation-2 overflow-hidden">
        {/* Service Images */}
        {formData.images && formData.images.length > 0 && (
          <div className="relative h-48 bg-muted">
            <Image
              src={formData.images[0].url}
              alt={formData.title}
              className="w-full h-full object-cover"
            />
            {formData.images.length > 1 && (
              <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                +{formData.images.length - 1} fotos
              </div>
            )}
          </div>
        )}

        <div className="p-6">
          {/* Service Header */}
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">
                  {getCategoryLabel(formData.category)}
                </span>
                {formData.certifications && formData.certifications.length > 0 && (
                  <Icon name="Shield" size={16} className="text-success" />
                )}
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                {formData.title}
              </h2>
              <div className="text-2xl font-bold text-primary">
                {getPricingDisplay()}
              </div>
            </div>
          </div>

          {/* Provider Info */}
          <div className="flex items-center space-x-3 mb-4 p-3 bg-muted rounded-lg">
            <Image
              src={mockProviderData.avatar}
              alt={mockProviderData.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="font-medium text-foreground">{mockProviderData.name}</div>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={14} className="text-warning fill-current" />
                  <span>{mockProviderData.rating}</span>
                  <span>({mockProviderData.reviewCount})</span>
                </div>
                <div>{mockProviderData.completedJobs} trabajos</div>
              </div>
            </div>
          </div>

          {/* Service Description */}
          <div className="mb-4">
            <h4 className="font-medium text-foreground mb-2">Descripción</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {showFullDescription 
                ? formData.description 
                : `${formData.description.slice(0, 150)}${formData.description.length > 150 ? '...' : ''}`
              }
            </p>
            {formData.description.length > 150 && (
              <button
                onClick={() => setShowFullDescription(!showFullDescription)}
                className="text-primary text-sm mt-2 hover:underline"
              >
                {showFullDescription ? 'Ver menos' : 'Ver más'}
              </button>
            )}
          </div>

          {/* Service Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  Duración: {formData.duration || 'A consultar'}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  Radio: {formData.serviceRadius ? `${formData.serviceRadius} km` : 'A consultar'}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {getAvailabilityDisplay()}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {formData.includesMaterials && (
                <div className="flex items-center space-x-2">
                  <Icon name="Package" size={16} className="text-success" />
                  <span className="text-sm text-success">Materiales incluidos</span>
                </div>
              )}
              
              {formData.satisfactionGuarantee && (
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} className="text-success" />
                  <span className="text-sm text-success">Garantía de satisfacción</span>
                </div>
              )}
              
              {formData.emergencyService && (
                <div className="flex items-center space-x-2">
                  <Icon name="Zap" size={16} className="text-warning" />
                  <span className="text-sm text-warning">Servicio de emergencia</span>
                </div>
              )}
            </div>
          </div>

          {/* Required Materials */}
          {formData.requiredMaterials && formData.requiredMaterials.length > 0 && (
            <div className="mb-4">
              <h4 className="font-medium text-foreground mb-2">Materiales Necesarios</h4>
              <div className="space-y-2">
                {formData.requiredMaterials.map((material, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">{material.name}</span>
                    {material.cost && (
                      <span className="font-medium">€{material.cost}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons Preview */}
          <div className="flex space-x-3 pt-4 border-t border-border">
            <Button variant="outline" fullWidth iconName="MessageCircle">
              Contactar
            </Button>
            <Button fullWidth iconName="Calendar">
              Reservar Ahora
            </Button>
          </div>
        </div>
      </div>

      {/* Publishing Options */}
      <div className="bg-muted p-4 rounded-lg">
        <h4 className="font-medium text-foreground mb-3">Opciones de Publicación</h4>
        <div className="space-y-3">
          <label className="flex items-center space-x-3">
            <input type="checkbox" className="rounded" defaultChecked />
            <span className="text-sm">Publicar inmediatamente</span>
          </label>
          <label className="flex items-center space-x-3">
            <input type="checkbox" className="rounded" />
            <span className="text-sm">Guardar como borrador</span>
          </label>
          <label className="flex items-center space-x-3">
            <input type="checkbox" className="rounded" defaultChecked />
            <span className="text-sm">Recibir notificaciones de nuevas solicitudes</span>
          </label>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6">
        <Button
          variant="outline"
          onClick={onPrevious}
          iconName="ArrowLeft"
          iconPosition="left"
        >
          Anterior
        </Button>
        
        <Button
          onClick={onPublish}
          loading={isPublishing}
          iconName="Send"
          iconPosition="right"
          className="bg-success hover:bg-success/90 text-success-foreground"
        >
          {isPublishing ? 'Publicando...' : 'Publicar Servicio'}
        </Button>
      </div>
    </div>
  );
};

export default PreviewStep;