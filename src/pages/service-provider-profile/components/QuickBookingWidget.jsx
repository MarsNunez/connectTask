import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';


const QuickBookingWidget = ({ services, onQuickBook }) => {
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [urgency, setUrgency] = useState('normal');
  const [isExpanded, setIsExpanded] = useState(false);

  const urgencyOptions = [
    { value: 'normal', label: 'Normal (2-7 días)' },
    { value: 'urgent', label: 'Urgente (24-48 horas) +€20' },
    { value: 'emergency', label: 'Emergencia (inmediato) +€50' }
  ];

  const serviceOptions = services.map(service => ({
    value: service.id,
    label: `${service.title} - ${service.price}`
  }));

  const getNextAvailableDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        value: date.toISOString().split('T')[0],
        label: date.toLocaleDateString('es-ES', { 
          weekday: 'short', 
          month: 'short', 
          day: 'numeric' 
        })
      });
    }
    
    return dates;
  };

  const getAvailableTimes = () => {
    return [
      { value: '09:00', label: '09:00 AM' },
      { value: '10:00', label: '10:00 AM' },
      { value: '11:00', label: '11:00 AM' },
      { value: '14:00', label: '02:00 PM' },
      { value: '15:00', label: '03:00 PM' },
      { value: '16:00', label: '04:00 PM' },
      { value: '17:00', label: '05:00 PM' }
    ];
  };

  const handleQuickBook = () => {
    if (selectedService && selectedDate && selectedTime) {
      onQuickBook({
        serviceId: selectedService,
        date: selectedDate,
        time: selectedTime,
        urgency: urgency
      });
    }
  };

  const getSelectedService = () => {
    return services.find(service => service.id === selectedService);
  };

  const calculateTotalPrice = () => {
    const service = getSelectedService();
    if (!service) return 0;
    
    let basePrice = parseFloat(service.price.replace(/[€,]/g, ''));
    let urgencyFee = 0;
    
    if (urgency === 'urgent') urgencyFee = 20;
    if (urgency === 'emergency') urgencyFee = 50;
    
    return basePrice + urgencyFee;
  };

  return (
    <div className="bg-card rounded-lg border border-border sticky top-24">
      {/* Widget Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Reserva Rápida</h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(!isExpanded)}
            className="lg:hidden"
          >
            <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={20} />
          </Button>
        </div>
      </div>

      {/* Widget Content */}
      <div className={`p-4 space-y-4 ${isExpanded ? 'block' : 'hidden lg:block'}`}>
        {/* Service Selection */}
        <Select
          label="Seleccionar servicio"
          options={serviceOptions}
          value={selectedService}
          onChange={setSelectedService}
          placeholder="Elige un servicio"
          required
        />

        {/* Date Selection */}
        <Select
          label="Fecha preferida"
          options={getNextAvailableDates()}
          value={selectedDate}
          onChange={setSelectedDate}
          placeholder="Selecciona una fecha"
          required
        />

        {/* Time Selection */}
        <Select
          label="Hora preferida"
          options={getAvailableTimes()}
          value={selectedTime}
          onChange={setSelectedTime}
          placeholder="Selecciona una hora"
          required
        />

        {/* Urgency Selection */}
        <Select
          label="Urgencia"
          options={urgencyOptions}
          value={urgency}
          onChange={setUrgency}
          description="Los servicios urgentes tienen costo adicional"
        />

        {/* Price Summary */}
        {selectedService && (
          <div className="bg-muted rounded-lg p-3">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Servicio base:</span>
                <span className="text-foreground">€{getSelectedService()?.price.replace(/[€,]/g, '')}</span>
              </div>
              
              {urgency !== 'normal' && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tarifa de urgencia:</span>
                  <span className="text-foreground">
                    +€{urgency === 'urgent' ? '20' : '50'}
                  </span>
                </div>
              )}
              
              <div className="flex justify-between font-semibold text-foreground border-t border-border pt-2">
                <span>Total estimado:</span>
                <span>€{calculateTotalPrice()}</span>
              </div>
            </div>
          </div>
        )}

        {/* Book Button */}
        <Button
          variant="default"
          size="lg"
          onClick={handleQuickBook}
          disabled={!selectedService || !selectedDate || !selectedTime}
          iconName="Calendar"
          iconPosition="left"
          fullWidth
        >
          Reservar Ahora
        </Button>

        {/* Alternative Actions */}
        <div className="space-y-2">
          <Button
            variant="outline"
            size="sm"
            iconName="MessageCircle"
            iconPosition="left"
            fullWidth
          >
            Consultar Disponibilidad
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            iconName="Phone"
            iconPosition="left"
            fullWidth
          >
            Llamar Directamente
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="space-y-3 pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="Shield" size={16} className="text-success" />
            <span>Pago seguro protegido</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="RotateCcw" size={16} className="text-primary" />
            <span>Cancelación gratuita 24h antes</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="CheckCircle" size={16} className="text-success" />
            <span>Garantía de satisfacción</span>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-primary/5 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Clock" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">Respuesta rápida</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Este proveedor responde en promedio en menos de 2 horas
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuickBookingWidget;