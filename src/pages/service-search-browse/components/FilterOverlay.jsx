import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterOverlay = ({ isOpen, onClose, filters, onApplyFilters }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    location: false,
    price: false,
    rating: false,
    availability: false,
    certification: false
  });

  const categories = [
    { id: 'limpieza', label: 'Limpieza del hogar', count: 234 },
    { id: 'fontaneria', label: 'Fontanería', count: 156 },
    { id: 'electricidad', label: 'Electricidad', count: 189 },
    { id: 'jardineria', label: 'Jardinería', count: 98 },
    { id: 'pintura', label: 'Pintura', count: 145 },
    { id: 'carpinteria', label: 'Carpintería', count: 87 },
    { id: 'mudanzas', label: 'Mudanzas', count: 76 },
    { id: 'tutoria', label: 'Tutoría', count: 203 }
  ];

  const certifications = [
    { id: 'verificado', label: 'Identidad verificada', count: 456 },
    { id: 'seguro', label: 'Con seguro', count: 234 },
    { id: 'antecedentes', label: 'Antecedentes verificados', count: 189 },
    { id: 'profesional', label: 'Certificación profesional', count: 123 }
  ];

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleCategoryChange = (categoryId, checked) => {
    setLocalFilters(prev => ({
      ...prev,
      categories: checked 
        ? [...prev.categories, categoryId]
        : prev.categories.filter(id => id !== categoryId)
    }));
  };

  const handleCertificationChange = (certId, checked) => {
    setLocalFilters(prev => ({
      ...prev,
      certifications: checked 
        ? [...prev.certifications, certId]
        : prev.certifications.filter(id => id !== certId)
    }));
  };

  const handlePriceChange = (field, value) => {
    setLocalFilters(prev => ({
      ...prev,
      priceRange: {
        ...prev.priceRange,
        [field]: parseInt(value) || 0
      }
    }));
  };

  const handleRatingChange = (rating) => {
    setLocalFilters(prev => ({
      ...prev,
      minRating: prev.minRating === rating ? 0 : rating
    }));
  };

  const handleApply = () => {
    onApplyFilters(localFilters);
    onClose();
  };

  const handleReset = () => {
    const resetFilters = {
      categories: [],
      location: { city: '', radius: 10 },
      priceRange: { min: 0, max: 500 },
      minRating: 0,
      availability: [],
      certifications: []
    };
    setLocalFilters(resetFilters);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-300 lg:hidden">
      <div className="absolute inset-x-0 bottom-0 bg-card rounded-t-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Filtros</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          {/* Categories */}
          <div className="border-b border-border">
            <button
              onClick={() => toggleSection('category')}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <span className="font-medium text-foreground">Categorías</span>
              <Icon 
                name={expandedSections.category ? "ChevronUp" : "ChevronDown"} 
                size={20} 
                className="text-muted-foreground"
              />
            </button>
            {expandedSections.category && (
              <div className="px-4 pb-4 space-y-3">
                {categories.map(category => (
                  <Checkbox
                    key={category.id}
                    label={`${category.label} (${category.count})`}
                    checked={localFilters.categories.includes(category.id)}
                    onChange={(e) => handleCategoryChange(category.id, e.target.checked)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Location */}
          <div className="border-b border-border">
            <button
              onClick={() => toggleSection('location')}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <span className="font-medium text-foreground">Ubicación</span>
              <Icon 
                name={expandedSections.location ? "ChevronUp" : "ChevronDown"} 
                size={20} 
                className="text-muted-foreground"
              />
            </button>
            {expandedSections.location && (
              <div className="px-4 pb-4 space-y-4">
                <Input
                  label="Ciudad"
                  placeholder="Madrid, Barcelona..."
                  value={localFilters.location.city}
                  onChange={(e) => setLocalFilters(prev => ({
                    ...prev,
                    location: { ...prev.location, city: e.target.value }
                  }))}
                />
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Radio: {localFilters.location.radius} km
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="50"
                    value={localFilters.location.radius}
                    onChange={(e) => setLocalFilters(prev => ({
                      ...prev,
                      location: { ...prev.location, radius: parseInt(e.target.value) }
                    }))}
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
          <div className="border-b border-border">
            <button
              onClick={() => toggleSection('price')}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <span className="font-medium text-foreground">Precio</span>
              <Icon 
                name={expandedSections.price ? "ChevronUp" : "ChevronDown"} 
                size={20} 
                className="text-muted-foreground"
              />
            </button>
            {expandedSections.price && (
              <div className="px-4 pb-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Mínimo (€)"
                    type="number"
                    value={localFilters.priceRange.min}
                    onChange={(e) => handlePriceChange('min', e.target.value)}
                  />
                  <Input
                    label="Máximo (€)"
                    type="number"
                    value={localFilters.priceRange.max}
                    onChange={(e) => handlePriceChange('max', e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Rating */}
          <div className="border-b border-border">
            <button
              onClick={() => toggleSection('rating')}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <span className="font-medium text-foreground">Valoración mínima</span>
              <Icon 
                name={expandedSections.rating ? "ChevronUp" : "ChevronDown"} 
                size={20} 
                className="text-muted-foreground"
              />
            </button>
            {expandedSections.rating && (
              <div className="px-4 pb-4 space-y-2">
                {[5, 4, 3, 2, 1].map(rating => (
                  <button
                    key={rating}
                    onClick={() => handleRatingChange(rating)}
                    className={`w-full flex items-center space-x-2 p-2 rounded-lg transition-colors ${
                      localFilters.minRating === rating 
                        ? 'bg-primary/10 text-primary' :'hover:bg-muted'
                    }`}
                  >
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Icon
                          key={i}
                          name="Star"
                          size={16}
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
          <div className="border-b border-border">
            <button
              onClick={() => toggleSection('certification')}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <span className="font-medium text-foreground">Certificaciones</span>
              <Icon 
                name={expandedSections.certification ? "ChevronUp" : "ChevronDown"} 
                size={20} 
                className="text-muted-foreground"
              />
            </button>
            {expandedSections.certification && (
              <div className="px-4 pb-4 space-y-3">
                {certifications.map(cert => (
                  <Checkbox
                    key={cert.id}
                    label={`${cert.label} (${cert.count})`}
                    checked={localFilters.certifications.includes(cert.id)}
                    onChange={(e) => handleCertificationChange(cert.id, e.target.checked)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-card">
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={handleReset}
              className="flex-1"
            >
              Limpiar
            </Button>
            <Button
              onClick={handleApply}
              className="flex-1"
            >
              Aplicar filtros
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterOverlay;