import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const AutoSaveIndicator = ({ formData, lastSaved }) => {
  const [saveStatus, setSaveStatus] = useState('saved'); // 'saving', 'saved', 'error'
  const [lastSavedTime, setLastSavedTime] = useState(lastSaved);

  useEffect(() => {
    // Simulate auto-save functionality
    const autoSaveTimer = setTimeout(() => {
      if (formData && Object.keys(formData).length > 0) {
        setSaveStatus('saving');
        
        // Simulate save operation
        setTimeout(() => {
          setSaveStatus('saved');
          setLastSavedTime(new Date());
          
          // Store in localStorage as backup
          localStorage.setItem('service-draft', JSON.stringify({
            ...formData,
            lastSaved: new Date().toISOString()
          }));
        }, 1000);
      }
    }, 2000);

    return () => clearTimeout(autoSaveTimer);
  }, [formData]);

  const formatLastSaved = (date) => {
    if (!date) return 'Nunca';
    
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Hace un momento';
    if (minutes < 60) return `Hace ${minutes} min`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `Hace ${hours}h`;
    
    return new Date(date).toLocaleDateString('es-ES');
  };

  const getStatusIcon = () => {
    switch (saveStatus) {
      case 'saving':
        return <Icon name="Loader2" size={16} className="animate-spin text-warning" />;
      case 'saved':
        return <Icon name="Check" size={16} className="text-success" />;
      case 'error':
        return <Icon name="AlertCircle" size={16} className="text-error" />;
      default:
        return <Icon name="Save" size={16} className="text-muted-foreground" />;
    }
  };

  const getStatusText = () => {
    switch (saveStatus) {
      case 'saving':
        return 'Guardando...';
      case 'saved':
        return `Guardado ${formatLastSaved(lastSavedTime)}`;
      case 'error':
        return 'Error al guardar';
      default:
        return 'Sin guardar';
    }
  };

  return (
    <div className="flex items-center space-x-2 text-sm">
      {getStatusIcon()}
      <span className={`${
        saveStatus === 'error' ? 'text-error' :
        saveStatus === 'saving' ? 'text-warning' :
        saveStatus === 'saved'? 'text-success' : 'text-muted-foreground'
      }`}>
        {getStatusText()}
      </span>
    </div>
  );
};

export default AutoSaveIndicator;