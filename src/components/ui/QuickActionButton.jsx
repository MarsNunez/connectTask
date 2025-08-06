import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';


const QuickActionButton = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const location = useLocation();

  const quickActions = [
    {
      label: 'Crear Servicio',
      icon: 'Plus',
      action: () => window.location.href = '/service-listing-creation',
      color: 'bg-primary hover:bg-primary/90'
    },
    {
      label: 'Actualizar Disponibilidad',
      icon: 'Calendar',
      action: () => window.location.href = '/service-provider-profile',
      color: 'bg-success hover:bg-success/90'
    },
    {
      label: 'Mensajes Rápidos',
      icon: 'MessageCircle',
      action: () => console.log('Quick messages'),
      color: 'bg-accent hover:bg-accent/90'
    }
  ];

  const handleMainButtonClick = () => {
    if (isExpanded) {
      setIsExpanded(false);
    } else {
      setIsExpanded(true);
    }
  };

  const handleActionClick = (action) => {
    action();
    setIsExpanded(false);
  };

  return (
    <div className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-100">
      {/* Quick Action Items */}
      {isExpanded && (
        <div className="absolute bottom-16 right-0 space-y-3 mb-2">
          {quickActions.map((action, index) => (
            <div
              key={action.label}
              className={`transform transition-all duration-300 ${
                isExpanded 
                  ? 'translate-y-0 opacity-100 scale-100' :'translate-y-4 opacity-0 scale-95'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center space-x-3">
                <span className="bg-card text-card-foreground px-3 py-2 rounded-lg shadow-elevation-2 text-sm font-medium whitespace-nowrap">
                  {action.label}
                </span>
                <button
                  onClick={() => handleActionClick(action.action)}
                  className={`w-12 h-12 rounded-full ${action.color} text-white shadow-elevation-2 flex items-center justify-center transition-transform hover:scale-110`}
                >
                  <Icon name={action.icon} size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Main FAB */}
      <button
        onClick={handleMainButtonClick}
        className={`w-14 h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-elevation-3 flex items-center justify-center transition-all duration-300 ${
          isExpanded ? 'rotate-45' : 'rotate-0'
        }`}
      >
        <Icon name="Plus" size={24} />
      </button>

      {/* Backdrop */}
      {isExpanded && (
        <div
          className="fixed inset-0 bg-black/20 -z-10"
          onClick={() => setIsExpanded(false)}
        />
      )}
    </div>
  );
};

export default QuickActionButton;