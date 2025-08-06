import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SortDropdown = ({ currentSort, onSortChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const sortOptions = [
    { value: 'relevance', label: 'Más relevante', icon: 'Target' },
    { value: 'price-low', label: 'Precio: menor a mayor', icon: 'ArrowUp' },
    { value: 'price-high', label: 'Precio: mayor a menor', icon: 'ArrowDown' },
    { value: 'rating', label: 'Mejor valorados', icon: 'Star' },
    { value: 'distance', label: 'Más cercanos', icon: 'MapPin' },
    { value: 'newest', label: 'Más recientes', icon: 'Clock' }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSortSelect = (sortValue) => {
    onSortChange(sortValue);
    setIsOpen(false);
  };

  const getCurrentSortLabel = () => {
    const current = sortOptions.find(option => option.value === currentSort);
    return current ? current.label : 'Ordenar por';
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        iconName="ChevronDown"
        iconPosition="right"
        iconSize={16}
        className="text-sm"
      >
        {getCurrentSortLabel()}
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-popover border border-border rounded-lg shadow-elevation-3 z-200">
          <div className="py-2">
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSortSelect(option.value)}
                className={`w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-muted transition-colors ${
                  currentSort === option.value 
                    ? 'bg-primary/10 text-primary' :'text-popover-foreground'
                }`}
              >
                <Icon 
                  name={option.icon} 
                  size={16} 
                  className={currentSort === option.value ? 'text-primary' : 'text-muted-foreground'}
                />
                <span className="text-sm">{option.label}</span>
                {currentSort === option.value && (
                  <Icon name="Check" size={14} className="text-primary ml-auto" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SortDropdown;