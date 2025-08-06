import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AboutSection = ({ provider }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpansion = () => {
    setIsExpanded(!isExpanded);
  };

  const shouldShowToggle = provider.description.length > 300;
  const displayText = isExpanded || !shouldShowToggle 
    ? provider.description 
    : provider.description.substring(0, 300) + '...';

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h2 className="text-2xl font-bold text-foreground mb-6">Acerca de {provider.name.split(' ')[0]}</h2>
      
      {/* Description */}
      <div className="mb-6">
        <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
          {displayText}
        </p>
        
        {shouldShowToggle && (
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleExpansion}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            className="mt-2 p-0"
          >
            {isExpanded ? 'Ver menos' : 'Ver más'}
          </Button>
        )}
      </div>

      {/* Experience & Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary mb-1">{provider.yearsExperience}</div>
          <div className="text-sm text-muted-foreground">Años de experiencia</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-success mb-1">{provider.totalJobs}</div>
          <div className="text-sm text-muted-foreground">Trabajos completados</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-warning mb-1">{provider.repeatClients}%</div>
          <div className="text-sm text-muted-foreground">Clientes recurrentes</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-accent mb-1">{provider.responseTime}</div>
          <div className="text-sm text-muted-foreground">Tiempo de respuesta</div>
        </div>
      </div>

      {/* Skills & Specializations */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-3">Especialidades</h3>
        <div className="flex flex-wrap gap-2">
          {provider.specializations.map((skill, index) => (
            <span
              key={index}
              className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Certifications */}
      {provider.certifications && provider.certifications.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-foreground mb-3">Certificaciones</h3>
          <div className="space-y-3">
            {provider.certifications.map((cert, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                  <Icon name="Award" size={20} className="text-success" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{cert.name}</h4>
                  <p className="text-sm text-muted-foreground">{cert.issuer} • {cert.year}</p>
                </div>
                {cert.verified && (
                  <div className="flex items-center gap-1 text-success text-sm">
                    <Icon name="CheckCircle" size={16} />
                    <span>Verificado</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-3">Idiomas</h3>
        <div className="flex flex-wrap gap-3">
          {provider.languages.map((language, index) => (
            <div key={index} className="flex items-center gap-2 bg-muted px-3 py-2 rounded-lg">
              <Icon name="Globe" size={16} className="text-muted-foreground" />
              <span className="text-sm text-foreground">{language.name}</span>
              <span className="text-xs text-muted-foreground">({language.level})</span>
            </div>
          ))}
        </div>
      </div>

      {/* Working Hours */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-3">Horarios de trabajo</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.entries(provider.workingHours).map(([day, hours]) => (
            <div key={day} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <span className="text-sm font-medium text-foreground capitalize">{day}</span>
              <span className="text-sm text-muted-foreground">
                {hours.isWorking ? `${hours.start} - ${hours.end}` : 'Cerrado'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutSection;