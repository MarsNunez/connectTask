import React from 'react';
import Icon from '../../../components/AppIcon';

const StepIndicator = ({ currentStep, totalSteps }) => {
  const steps = [
    { id: 1, title: 'Información Básica', icon: 'FileText' },
    { id: 2, title: 'Precios y Disponibilidad', icon: 'DollarSign' },
    { id: 3, title: 'Opciones Avanzadas', icon: 'Settings' },
    { id: 4, title: 'Vista Previa', icon: 'Eye' }
  ];

  return (
    <div className="mb-8">
      {/* Mobile Step Indicator */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-foreground">
            Paso {currentStep} de {totalSteps}
          </span>
          <span className="text-sm text-muted-foreground">
            {Math.round((currentStep / totalSteps) * 100)}% completado
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
        <div className="mt-3">
          <h2 className="text-lg font-semibold text-foreground">
            {steps[currentStep - 1]?.title}
          </h2>
        </div>
      </div>

      {/* Desktop Step Indicator */}
      <div className="hidden lg:block">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const isActive = step.id === currentStep;
            const isCompleted = step.id < currentStep;
            const isUpcoming = step.id > currentStep;

            return (
              <React.Fragment key={step.id}>
                <div className="flex items-center space-x-3">
                  <div className={`
                    flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300
                    ${isCompleted 
                      ? 'bg-success border-success text-success-foreground' 
                      : isActive 
                        ? 'bg-primary border-primary text-primary-foreground'
                        : 'bg-background border-border text-muted-foreground'
                    }
                  `}>
                    {isCompleted ? (
                      <Icon name="Check" size={20} />
                    ) : (
                      <Icon name={step.icon} size={20} />
                    )}
                  </div>
                  <div className="hidden xl:block">
                    <div className={`font-medium text-sm ${
                      isActive ? 'text-primary' : 
                      isCompleted ? 'text-success': 'text-muted-foreground'
                    }`}>
                      {step.title}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Paso {step.id}
                    </div>
                  </div>
                </div>
                
                {index < steps.length - 1 && (
                  <div className="flex-1 mx-4">
                    <div className={`h-0.5 transition-all duration-300 ${
                      step.id < currentStep ? 'bg-success' : 'bg-border'
                    }`} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepIndicator;