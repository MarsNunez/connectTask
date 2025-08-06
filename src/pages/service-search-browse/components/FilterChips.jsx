import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterChips = ({ activeFilters, onRemoveFilter, onClearAll, resultCount }) => {
  const getFilterLabel = (filter) => {
    switch (filter.type) {
      case 'category':
        return filter.label;
      case 'location':
        return `${filter.label} (${filter.radius}km)`;
      case 'price':
        return `€${filter.min}-€${filter.max}`;
      case 'rating':
        return `${filter.value}+ estrellas`;
      case 'availability':
        return filter.label;
      case 'certification':
        return `Certificado: ${filter.label}`;
      default:
        return filter.label;
    }
  };

  if (activeFilters.length === 0) {
    return null;
  }

  return (
    <div className="bg-card border-b border-border px-4 py-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-muted-foreground">
          {resultCount} servicios encontrados
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="text-secondary hover:text-secondary/80"
        >
          Limpiar todo
        </Button>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {activeFilters.map((filter, index) => (
          <div
            key={`${filter.type}-${index}`}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
          >
            <span>{getFilterLabel(filter)}</span>
            <button
              onClick={() => onRemoveFilter(filter)}
              className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
            >
              <Icon name="X" size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterChips;