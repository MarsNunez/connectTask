import React from 'react';
import Icon from '../../../components/AppIcon';

const UserTypeToggle = ({ userType, onUserTypeChange }) => {
  const userTypes = [
    {
      type: 'client',
      label: 'Busco Servicios',
      description: 'Necesito contratar profesionales',
      icon: 'Search'
    },
    {
      type: 'provider',
      label: 'Ofrezco Servicios',
      description: 'Quiero trabajar como profesional',
      icon: 'Briefcase'
    }
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-foreground mb-3">
        ¿Cómo quieres usar TaskConnect?
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {userTypes.map((type) => (
          <button
            key={type.type}
            onClick={() => onUserTypeChange(type.type)}
            className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
              userType === type.type
                ? 'border-primary bg-primary/5 shadow-elevation-1'
                : 'border-border bg-card hover:border-primary/50 hover:bg-muted/50'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg ${
                userType === type.type
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}>
                <Icon name={type.icon} size={20} />
              </div>
              <div className="flex-1">
                <h4 className={`font-medium ${
                  userType === type.type ? 'text-primary' : 'text-foreground'
                }`}>
                  {type.label}
                </h4>
                <p className="text-sm text-muted-foreground mt-1">
                  {type.description}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default UserTypeToggle;