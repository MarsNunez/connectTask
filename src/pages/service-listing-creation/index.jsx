import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import DesktopNavigation from '../../components/ui/DesktopNavigation';
import BottomNavigation from '../../components/ui/BottomNavigation';
import QuickActionButton from '../../components/ui/QuickActionButton';

// Import step components
import StepIndicator from './components/StepIndicator';
import AutoSaveIndicator from './components/AutoSaveIndicator';
import BasicInfoStep from './components/BasicInfoStep';
import PricingStep from './components/PricingStep';
import AdvancedOptionsStep from './components/AdvancedOptionsStep';
import PreviewStep from './components/PreviewStep';

const ServiceListingCreation = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isPublishing, setIsPublishing] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);

  const [formData, setFormData] = useState({
    // Basic Info
    title: '',
    category: '',
    description: '',
    images: [],
    
    // Pricing
    pricingType: '',
    hourlyRate: '',
    fixedPrice: '',
    basicPackage: '',
    premiumPackage: '',
    duration: '',
    availability: [],
    startTime: '09:00',
    endTime: '18:00',
    includesMaterials: false,
    emergencyService: false,
    recurringDiscount: false,
    
    // Advanced Options
    serviceRadius: '',
    serviceLocation: '',
    experienceLevel: '',
    requiredMaterials: [],
    certifications: [],
    specialRequirements: '',
    freeConsultation: false,
    satisfactionGuarantee: false,
    followUpService: false,
    cleanupIncluded: false
  });

  const totalSteps = 4;

  // Load draft from localStorage on component mount
  useEffect(() => {
    const savedDraft = localStorage.getItem('service-draft');
    if (savedDraft) {
      try {
        const draft = JSON.parse(savedDraft);
        setFormData(draft);
        setLastSaved(draft.lastSaved);
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  }, []);

  const updateFormData = (updates) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear draft from localStorage
      localStorage.removeItem('service-draft');
      
      // Show success and redirect
      alert('¡Servicio publicado exitosamente!');
      navigate('/service-provider-profile');
    } catch (error) {
      console.error('Error publishing service:', error);
      alert('Error al publicar el servicio. Inténtalo de nuevo.');
    } finally {
      setIsPublishing(false);
    }
  };

  const handleExit = () => {
    setShowExitModal(true);
  };

  const confirmExit = () => {
    navigate('/service-discovery-dashboard');
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <BasicInfoStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleNext}
          />
        );
      case 2:
        return (
          <PricingStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 3:
        return (
          <AdvancedOptionsStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 4:
        return (
          <PreviewStep
            formData={formData}
            onPrevious={handlePrevious}
            onPublish={handlePublish}
            isPublishing={isPublishing}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <DesktopNavigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 lg:pb-6">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
              Crear Nuevo Servicio
            </h1>
            <p className="text-muted-foreground mt-1">
              Completa la información para publicar tu servicio
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <AutoSaveIndicator formData={formData} lastSaved={lastSaved} />
            <Button
              variant="ghost"
              onClick={handleExit}
              iconName="X"
              iconPosition="left"
              className="text-muted-foreground hover:text-foreground"
            >
              Salir
            </Button>
          </div>
        </div>

        {/* Step Indicator */}
        <StepIndicator currentStep={currentStep} totalSteps={totalSteps} />

        {/* Form Content */}
        <div className="bg-card border border-border rounded-lg shadow-elevation-1 p-6 lg:p-8">
          {renderCurrentStep()}
        </div>

        {/* Mobile Step Navigation */}
        <div className="lg:hidden fixed bottom-16 left-0 right-0 bg-card border-t border-border p-4">
          <div className="flex justify-between items-center">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              iconName="ArrowLeft"
              iconPosition="left"
              size="sm"
            >
              Anterior
            </Button>
            
            <div className="text-sm text-muted-foreground">
              {currentStep} / {totalSteps}
            </div>
            
            {currentStep < totalSteps ? (
              <Button
                onClick={handleNext}
                iconName="ArrowRight"
                iconPosition="right"
                size="sm"
              >
                Siguiente
              </Button>
            ) : (
              <Button
                onClick={handlePublish}
                loading={isPublishing}
                iconName="Send"
                iconPosition="right"
                size="sm"
                className="bg-success hover:bg-success/90 text-success-foreground"
              >
                Publicar
              </Button>
            )}
          </div>
        </div>
      </main>

      {/* Exit Confirmation Modal */}
      {showExitModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-300 p-4">
          <div className="bg-card rounded-lg shadow-elevation-3 max-w-md w-full p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Icon name="AlertTriangle" size={24} className="text-warning" />
              <h3 className="text-lg font-semibold text-foreground">
                ¿Salir sin guardar?
              </h3>
            </div>
            
            <p className="text-muted-foreground mb-6">
              Tienes cambios sin guardar. Si sales ahora, se perderán todos los datos ingresados.
            </p>
            
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowExitModal(false)}
                fullWidth
              >
                Cancelar
              </Button>
              <Button
                variant="destructive"
                onClick={confirmExit}
                fullWidth
              >
                Salir sin Guardar
              </Button>
            </div>
          </div>
        </div>
      )}

      <BottomNavigation />
      <QuickActionButton />
    </div>
  );
};

export default ServiceListingCreation;