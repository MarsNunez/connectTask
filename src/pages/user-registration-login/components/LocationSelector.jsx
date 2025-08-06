import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LocationSelector = ({ location, onLocationChange }) => {
  const [isDetecting, setIsDetecting] = useState(false);

  // Peru departments and major cities
  const popularCities = [
    'Lima, Lima',
    'Arequipa, Arequipa', 
    'Trujillo, La Libertad',
    'Chiclayo, Lambayeque',
    'Piura, Piura',
    'Cusco, Cusco',
    'Huancayo, Junín',
    'Iquitos, Loreto',
    'Tacna, Tacna',
    'Callao, Callao',
    'Chimbote, Áncash',
    'Cajamarca, Cajamarca'
  ];

  const departments = [
    'Lima', 'Arequipa', 'La Libertad', 'Lambayeque', 'Piura', 'Cusco',
    'Junín', 'Loreto', 'Tacna', 'Callao', 'Áncash', 'Cajamarca',
    'Puno', 'Ica', 'Ucayali', 'San Martín', 'Huánuco', 'Ayacucho',
    'Apurímac', 'Amazonas', 'Tumbes', 'Moquegua', 'Pasco',
    'Huancavelica', 'Madre de Dios'
  ];

  const handleDetectLocation = () => {
    setIsDetecting(true);
    
    // Simulate geolocation detection for Peru
    setTimeout(() => {
      const mockLocation = 'Lima, Lima';
      onLocationChange(mockLocation);
      setIsDetecting(false);
    }, 2000);
  };

  const handleCitySelect = (city) => {
    onLocationChange(city);
  };

  const handleDepartmentSelect = (department) => {
    onLocationChange(`${department}, Perú`);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Ubicación *
        </label>
        <p className="text-sm text-muted-foreground mb-3">
          Ayúdanos a conectarte with servicios cercanos en Perú
        </p>
      </div>

      {/* Manual Input */}
      <div className="relative">
        <Icon 
          name="MapPin" 
          size={16} 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
        />
        <input
          type="text"
          placeholder="Escribe tu ciudad o departamento..."
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      {/* Detect Location Button */}
      <Button
        variant="outline"
        fullWidth
        onClick={handleDetectLocation}
        loading={isDetecting}
        iconName="Navigation"
        iconPosition="left"
        iconSize={16}
      >
        {isDetecting ? 'Detectando ubicación...' : 'Detectar mi ubicación'}
      </Button>

      {/* Popular Cities */}
      <div>
        <h4 className="text-sm font-medium text-foreground mb-2">
          Ciudades principales
        </h4>
        <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
          {popularCities.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => handleCitySelect(city)}
              className={`p-2 text-left text-sm rounded-lg border transition-colors ${
                location === city
                  ? 'border-primary bg-primary/5 text-primary' :'border-border bg-card hover:border-primary/50 hover:bg-muted/50 text-foreground'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Departments */}
      <div>
        <h4 className="text-sm font-medium text-foreground mb-2">
          Departamentos
        </h4>
        <div className="grid grid-cols-3 gap-1 max-h-24 overflow-y-auto">
          {departments.map((department) => (
            <button
              key={department}
              type="button"
              onClick={() => handleDepartmentSelect(department)}
              className={`p-1.5 text-left text-xs rounded border transition-colors ${
                location?.includes(department)
                  ? 'border-primary bg-primary/5 text-primary' :'border-border bg-card hover:border-primary/50 hover:bg-muted/50 text-foreground'
              }`}
            >
              {department}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LocationSelector;