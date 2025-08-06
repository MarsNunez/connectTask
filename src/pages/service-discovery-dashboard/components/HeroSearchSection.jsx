import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const HeroSearchSection = ({ onSearch, onLocationUpdate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentLocation, setCurrentLocation] = useState('Madrid, España');
  const [isLocationLoading, setIsLocationLoading] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch?.(searchQuery);
    }
  };

  const handleLocationDetection = () => {
    setIsLocationLoading(true);
    // Mock location detection
    setTimeout(() => {
      const mockLocations = [
        'Barcelona, España',
        'Valencia, España',
        'Sevilla, España',
        'Bilbao, España'
      ];
      const randomLocation = mockLocations[Math.floor(Math.random() * mockLocations.length)];
      setCurrentLocation(randomLocation);
      onLocationUpdate?.(randomLocation);
      setIsLocationLoading(false);
    }, 1500);
  };

  return (
    <div className="bg-gradient-primary text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative max-w-7xl mx-auto px-4 py-16 sm:py-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Bienvenido a HELP-PERU
          </h1>
          <p className="text-xl md:text-2xl opacity-90 mb-8">
            Conectamos servicios de calidad en todo Perú
          </p>
          <p className="text-lg opacity-75 max-w-2xl mx-auto">
            Encuentra profesionales locales confiables o ofrece tus servicios 
            a miles de peruanos que los necesitan
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="max-w-4xl mx-auto mb-6">
          <div className="bg-white rounded-xl shadow-elevation-2 p-4 lg:p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <Input
                  type="search"
                  placeholder="¿Qué servicio necesitas? (ej: limpieza, fontanería, jardinería)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="text-lg"
                />
              </div>
              <div className="lg:w-64">
                <div className="relative">
                  <Input
                    type="text"
                    value={currentLocation}
                    readOnly
                    className="pr-10 cursor-pointer"
                    onClick={handleLocationDetection}
                  />
                  <button
                    type="button"
                    onClick={handleLocationDetection}
                    disabled={isLocationLoading}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {isLocationLoading ? (
                      <Icon name="Loader2" size={20} className="animate-spin" />
                    ) : (
                      <Icon name="MapPin" size={20} />
                    )}
                  </button>
                </div>
              </div>
              <Button
                type="submit"
                size="lg"
                className="lg:px-8"
                iconName="Search"
                iconPosition="left"
              >
                Buscar
              </Button>
            </div>
          </div>
        </form>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-2xl lg:text-3xl font-bold">15,000+</div>
            <div className="text-sm lg:text-base opacity-80">Profesionales</div>
          </div>
          <div className="text-center">
            <div className="text-2xl lg:text-3xl font-bold">50+</div>
            <div className="text-sm lg:text-base opacity-80">Categorías</div>
          </div>
          <div className="text-center">
            <div className="text-2xl lg:text-3xl font-bold">4.8★</div>
            <div className="text-sm lg:text-base opacity-80">Valoración</div>
          </div>
          <div className="text-center">
            <div className="text-2xl lg:text-3xl font-bold">24/7</div>
            <div className="text-sm lg:text-base opacity-80">Disponible</div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm opacity-75">
            Únete a miles de peruanos que confían en HELP-PERU
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroSearchSection;