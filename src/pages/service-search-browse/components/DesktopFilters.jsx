import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const DesktopFilters = ({ filters, onFiltersChange, resultCount }) => {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    location: true,
    price: true,
    rating: true,
    availability: false,
    certification: false
  });

  // Peru-specific service categories
  const categories = [
    { id: 'limpieza', label: 'Limpieza del hogar', count: 234 },
    { id: 'gasfiteria', label: 'Gasfitería', count: 156 },
    { id: 'electricidad', label: 'Electricidad', count: 189 },
    { id: 'jardineria', label: 'Jardinería', count: 98 },
    { id: 'pintura', label: 'Pintura', count: 145 },
    { id: 'carpinteria', label: 'Carpintería', count: 87 },
    { id: 'mudanzas', label: 'Mudanzas', count: 76 },
    { id: 'tutoria', label: 'Tutoría', count: 203 },
    { id: 'seguridad', label: 'Seguridad', count: 124 },
    { id: 'construccion', label: 'Construcción', count: 167 },
    { id: 'mecanica', label: 'Mecánica automotriz', count: 89 },
    { id: 'delivery', label: 'Delivery y mensajería', count: 142 },
    { id: 'cuidado-personas', label: 'Cuidado de personas', count: 95 },
    { id: 'eventos', label: 'Organización de eventos', count: 73 },
    { id: 'tecnologia', label: 'Soporte técnico', count: 118 }
  ];

  const certifications = [
    { id: 'verificado', label: 'Identidad verificada', count: 456 },
    { id: 'seguro', label: 'Con seguro', count: 234 },
    { id: 'antecedentes', label: 'Antecedentes verificados', count: 189 },
    { id: 'profesional', label: 'Certificación profesional', count: 123 },
    { id: 'sunat', label: 'Registrado en SUNAT', count: 167 },
    { id: 'experiencia', label: 'Más de 2 años experiencia', count: 298 }
  ];

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleCategoryChange = (categoryId, checked) => {
    const newCategories = checked 
      ? [...filters.categories, categoryId]
      : filters.categories.filter(id => id !== categoryId);
    
    onFiltersChange({
      ...filters,
      categories: newCategories
    });
  };

  const handleCertificationChange = (certId, checked) => {
    const newCertifications = checked 
      ? [...filters.certifications, certId]
      : filters.certifications.filter(id => id !== certId);
    
    onFiltersChange({
      ...filters,
      certifications: newCertifications
    });
  };

  const handlePriceChange = (field, value) => {
    onFiltersChange({
      ...filters,
      priceRange: {
        ...filters.priceRange,
        [field]: parseInt(value) || 0
      }
    });
  };

  const handleRatingChange = (rating) => {
    onFiltersChange({
      ...filters,
      minRating: filters.minRating === rating ? 0 : rating
    });
  };

  const handleReset = () => {
    onFiltersChange({
      categories: [],
      location: { city: '', radius: 10 },
      priceRange: { min: 0, max: 500 },
      minRating: 0,
      availability: [],
      certifications: []
    });
  };

  return (
    <div className="w-80 bg-card border-r border-border h-full overflow-y-auto">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold text-foreground">Filtros</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="text-secondary hover:text-secondary/80"
          >
            Limpiar
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          {resultCount} servicios encontrados
        </p>
      </div>

      {/* Filters Content */}
      <div className="p-4 space-y-6">
        {/* Categories */}
        <div>
          <button
            onClick={() => toggleSection('category')}
            className="w-full flex items-center justify-between mb-3"
          >
            <h3 className="font-medium text-foreground">Categorías</h3>
            <Icon 
              name={expandedSections.category ? "ChevronUp" : "ChevronDown"} 
              size={16} 
              className="text-muted-foreground"
            />
          </button>
          {expandedSections.category && (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {categories.map(category => (
                <Checkbox
                  key={category.id}
                  label={`${category.label} (${category.count})`}
                  checked={filters.categories.includes(category.id)}
                  onChange={(e) => handleCategoryChange(category.id, e.target.checked)}
                  className="text-sm"
                />
              ))}
            </div>
          )}
        </div>

        {/* Location */}
        <div>
          <button
            onClick={() => toggleSection('location')}
            className="w-full flex items-center justify-between mb-3"
          >
            <h3 className="font-medium text-foreground">Ubicación</h3>
            <Icon 
              name={expandedSections.location ? "ChevronUp" : "ChevronDown"} 
              size={16} 
              className="text-muted-foreground"
            />
          </button>
          {expandedSections.location && (
            <div className="space-y-4">
              <Input
                label="Ciudad o Departamento"
                placeholder="Lima, Arequipa, Trujillo..."
                value={filters.location.city}
                onChange={(e) => onFiltersChange({
                  ...filters,
                  location: { ...filters.location, city: e.target.value }
                })}
              />
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Radio: {filters.location.radius} km
                </label>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={filters.location.radius}
                  onChange={(e) => onFiltersChange({
                    ...filters,
                    location: { ...filters.location, radius: parseInt(e.target.value) }
                  })}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>1 km</span>
                  <span>50 km</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Price Range */}
        <div>
          <button
            onClick={() => toggleSection('price')}
            className="w-full flex items-center justify-between mb-3"
          >
            <h3 className="font-medium text-foreground">Precio</h3>
            <Icon 
              name={expandedSections.price ? "ChevronUp" : "ChevronDown"} 
              size={16} 
              className="text-muted-foreground"
            />
          </button>
          {expandedSections.price && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Mínimo (S/)"
                  type="number"
                  value={filters.priceRange.min}
                  onChange={(e) => handlePriceChange('min', e.target.value)}
                />
                <Input
                  label="Máximo (S/)"
                  type="number"
                  value={filters.priceRange.max}
                  onChange={(e) => handlePriceChange('max', e.target.value)}
                />
              </div>
            </div>
          )}
        </div>

        {/* Rating */}
        <div>
          <button
            onClick={() => toggleSection('rating')}
            className="w-full flex items-center justify-between mb-3"
          >
            <h3 className="font-medium text-foreground">Valoración mínima</h3>
            <Icon 
              name={expandedSections.rating ? "ChevronUp" : "ChevronDown"} 
              size={16} 
              className="text-muted-foreground"
            />
          </button>
          {expandedSections.rating && (
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map(rating => (
                <button
                  key={rating}
                  onClick={() => handleRatingChange(rating)}
                  className={`w-full flex items-center space-x-2 p-2 rounded-lg transition-colors text-left ${
                    filters.minRating === rating 
                      ? 'bg-primary/10 text-primary' :'hover:bg-muted'
                  }`}
                >
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={14}
                        className={i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                  <span className="text-sm">y superior</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Certifications */}
        <div>
          <button
            onClick={() => toggleSection('certification')}
            className="w-full flex items-center justify-between mb-3"
          >
            <h3 className="font-medium text-foreground">Certificaciones</h3>
            <Icon 
              name={expandedSections.certification ? "ChevronUp" : "ChevronDown"} 
              size={16} 
              className="text-muted-foreground"
            />
          </button>
          {expandedSections.certification && (
            <div className="space-y-2">
              {certifications.map(cert => (
                <Checkbox
                  key={cert.id}
                  label={`${cert.label} (${cert.count})`}
                  checked={filters.certifications.includes(cert.id)}
                  onChange={(e) => handleCertificationChange(cert.id, e.target.checked)}
                  className="text-sm"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DesktopFilters;