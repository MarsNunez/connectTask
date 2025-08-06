import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const PricingStep = ({ formData, updateFormData, onNext, onPrevious }) => {
  const [selectedDays, setSelectedDays] = useState(formData.availability || []);

  const pricingTypes = [
    { value: 'hourly', label: 'Por Hora' },
    { value: 'fixed', label: 'Precio Fijo' },
    { value: 'package', label: 'Paquetes' }
  ];

  const durationOptions = [
    { value: '30min', label: '30 minutos' },
    { value: '1h', label: '1 hora' },
    { value: '2h', label: '2 horas' },
    { value: '4h', label: '4 horas' },
    { value: '8h', label: '8 horas (día completo)' },
    { value: 'custom', label: 'Personalizado' }
  ];

  const weekDays = [
    { id: 'monday', label: 'Lunes', short: 'L' },
    { id: 'tuesday', label: 'Martes', short: 'M' },
    { id: 'wednesday', label: 'Miércoles', short: 'X' },
    { id: 'thursday', label: 'Jueves', short: 'J' },
    { id: 'friday', label: 'Viernes', short: 'V' },
    { id: 'saturday', label: 'Sábado', short: 'S' },
    { id: 'sunday', label: 'Domingo', short: 'D' }
  ];

  const handleInputChange = (field, value) => {
    updateFormData({ [field]: value });
  };

  const handleDayToggle = (dayId) => {
    const updatedDays = selectedDays.includes(dayId)
      ? selectedDays.filter(day => day !== dayId)
      : [...selectedDays, dayId];
    
    setSelectedDays(updatedDays);
    updateFormData({ availability: updatedDays });
  };

  const calculateEstimatedEarnings = () => {
    if (formData.pricingType === 'hourly' && formData.hourlyRate) {
      const rate = parseFloat(formData.hourlyRate);
      return {
        daily: (rate * 8).toFixed(0),
        weekly: (rate * 8 * 5).toFixed(0),
        monthly: (rate * 8 * 20).toFixed(0)
      };
    }
    return null;
  };

  const earnings = calculateEstimatedEarnings();

  const isFormValid = () => {
    if (formData.pricingType === 'hourly') {
      return formData.hourlyRate && parseFloat(formData.hourlyRate) > 0;
    } else if (formData.pricingType === 'fixed') {
      return formData.fixedPrice && parseFloat(formData.fixedPrice) > 0;
    }
    return formData.pricingType;
  };

  return (
    <div className="space-y-6">
      {/* Pricing Type */}
      <div>
        <Select
          label="Tipo de Precio"
          placeholder="Selecciona cómo cobrar"
          options={pricingTypes}
          value={formData.pricingType}
          onChange={(value) => handleInputChange('pricingType', value)}
          required
        />
      </div>

      {/* Hourly Rate */}
      {formData.pricingType === 'hourly' && (
        <div className="space-y-4">
          <Input
            label="Tarifa por Hora"
            type="number"
            placeholder="15.00"
            value={formData.hourlyRate}
            onChange={(e) => handleInputChange('hourlyRate', e.target.value)}
            required
            min="5"
            max="200"
            description="Precio en euros por hora de trabajo"
          />
          
          {earnings && (
            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-medium text-foreground mb-3 flex items-center">
                <Icon name="Calculator" size={16} className="mr-2" />
                Ingresos Estimados
              </h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <div className="font-semibold text-foreground">€{earnings.daily}</div>
                  <div className="text-muted-foreground">Por día</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-foreground">€{earnings.weekly}</div>
                  <div className="text-muted-foreground">Por semana</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-foreground">€{earnings.monthly}</div>
                  <div className="text-muted-foreground">Por mes</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Fixed Price */}
      {formData.pricingType === 'fixed' && (
        <div>
          <Input
            label="Precio Fijo"
            type="number"
            placeholder="50.00"
            value={formData.fixedPrice}
            onChange={(e) => handleInputChange('fixedPrice', e.target.value)}
            required
            min="10"
            max="1000"
            description="Precio total del servicio en euros"
          />
        </div>
      )}

      {/* Package Pricing */}
      {formData.pricingType === 'package' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Paquete Básico"
              type="number"
              placeholder="30.00"
              value={formData.basicPackage}
              onChange={(e) => handleInputChange('basicPackage', e.target.value)}
              description="Servicio básico"
            />
            <Input
              label="Paquete Premium"
              type="number"
              placeholder="60.00"
              value={formData.premiumPackage}
              onChange={(e) => handleInputChange('premiumPackage', e.target.value)}
              description="Servicio completo"
            />
          </div>
        </div>
      )}

      {/* Service Duration */}
      <div>
        <Select
          label="Duración Estimada"
          placeholder="¿Cuánto tiempo toma?"
          options={durationOptions}
          value={formData.duration}
          onChange={(value) => handleInputChange('duration', value)}
          description="Tiempo aproximado para completar el servicio"
        />
      </div>

      {/* Availability */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">
          Disponibilidad
        </label>
        <div className="space-y-4">
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day) => (
              <button
                key={day.id}
                onClick={() => handleDayToggle(day.id)}
                className={`aspect-square rounded-lg border-2 flex flex-col items-center justify-center p-2 transition-colors ${
                  selectedDays.includes(day.id)
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <span className="text-xs font-medium">{day.short}</span>
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Hora de Inicio"
              type="time"
              value={formData.startTime || '09:00'}
              onChange={(e) => handleInputChange('startTime', e.target.value)}
            />
            <Input
              label="Hora de Fin"
              type="time"
              value={formData.endTime || '18:00'}
              onChange={(e) => handleInputChange('endTime', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Additional Options */}
      <div className="space-y-4">
        <h4 className="font-medium text-foreground">Opciones Adicionales</h4>
        
        <Checkbox
          label="Incluir materiales en el precio"
          checked={formData.includesMaterials || false}
          onChange={(e) => handleInputChange('includesMaterials', e.target.checked)}
          description="Los materiales necesarios están incluidos en el precio"
        />
        
        <Checkbox
          label="Servicio de emergencia disponible"
          checked={formData.emergencyService || false}
          onChange={(e) => handleInputChange('emergencyService', e.target.checked)}
          description="Disponible para servicios urgentes con recargo"
        />
        
        <Checkbox
          label="Descuento por servicios recurrentes"
          checked={formData.recurringDiscount || false}
          onChange={(e) => handleInputChange('recurringDiscount', e.target.checked)}
          description="Ofrecer descuento para clientes regulares"
        />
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
          onClick={onNext}
          disabled={!isFormValid()}
          iconName="ArrowRight"
          iconPosition="right"
        >
          Continuar
        </Button>
      </div>
    </div>
  );
};

export default PricingStep;