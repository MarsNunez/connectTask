import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const AdvancedOptionsStep = ({ formData, updateFormData, onNext, onPrevious }) => {
  const [showMap, setShowMap] = useState(false);

  const serviceRadiusOptions = [
    { value: '5', label: '5 km' },
    { value: '10', label: '10 km' },
    { value: '15', label: '15 km' },
    { value: '25', label: '25 km' },
    { value: '50', label: '50 km' },
    { value: 'unlimited', label: 'Sin límite' }
  ];

  const experienceLevels = [
    { value: 'beginner', label: 'Principiante (0-1 años)' },
    { value: 'intermediate', label: 'Intermedio (2-5 años)' },
    { value: 'advanced', label: 'Avanzado (5-10 años)' },
    { value: 'expert', label: 'Experto (10+ años)' }
  ];

  const certificationTypes = [
    { value: 'professional', label: 'Certificación Profesional' },
    { value: 'trade', label: 'Certificación de Oficio' },
    { value: 'safety', label: 'Certificación de Seguridad' },
    { value: 'insurance', label: 'Seguro de Responsabilidad' },
    { value: 'background', label: 'Verificación de Antecedentes' }
  ];

  const handleInputChange = (field, value) => {
    updateFormData({ [field]: value });
  };

  const handleRequiredMaterialsChange = (index, field, value) => {
    const materials = [...(formData.requiredMaterials || [])];
    if (!materials[index]) {
      materials[index] = {};
    }
    materials[index][field] = value;
    updateFormData({ requiredMaterials: materials });
  };

  const addMaterial = () => {
    const materials = [...(formData.requiredMaterials || [])];
    materials.push({ name: '', cost: '', required: true });
    updateFormData({ requiredMaterials: materials });
  };

  const removeMaterial = (index) => {
    const materials = [...(formData.requiredMaterials || [])];
    materials.splice(index, 1);
    updateFormData({ requiredMaterials: materials });
  };

  const handleCertificationToggle = (certType) => {
    const certifications = formData.certifications || [];
    const updated = certifications.includes(certType)
      ? certifications.filter(cert => cert !== certType)
      : [...certifications, certType];
    updateFormData({ certifications: updated });
  };

  return (
    <div className="space-y-6">
      {/* Service Area */}
      <div>
        <Select
          label="Radio de Servicio"
          placeholder="¿Qué distancia cubres?"
          options={serviceRadiusOptions}
          value={formData.serviceRadius}
          onChange={(value) => handleInputChange('serviceRadius', value)}
          description="Distancia máxima que estás dispuesto a viajar"
        />
      </div>

      {/* Service Location Map */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">
          Ubicación de Servicio
        </label>
        <div className="space-y-3">
          <Input
            type="text"
            placeholder="Dirección base o área principal"
            value={formData.serviceLocation || ''}
            onChange={(e) => handleInputChange('serviceLocation', e.target.value)}
            description="Tu ubicación principal para calcular distancias"
          />
          
          <Button
            variant="outline"
            onClick={() => setShowMap(!showMap)}
            iconName="Map"
            iconPosition="left"
            fullWidth
          >
            {showMap ? 'Ocultar Mapa' : 'Ver en Mapa'}
          </Button>
          
          {showMap && (
            <div className="w-full h-64 rounded-lg overflow-hidden border border-border">
              <iframe
                width="100%"
                height="100%"
                loading="lazy"
                title="Área de Servicio"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=40.4168,-3.7038&z=12&output=embed"
                className="border-0"
              />
            </div>
          )}
        </div>
      </div>

      {/* Experience Level */}
      <div>
        <Select
          label="Nivel de Experiencia"
          placeholder="Selecciona tu nivel"
          options={experienceLevels}
          value={formData.experienceLevel}
          onChange={(value) => handleInputChange('experienceLevel', value)}
          description="Ayuda a los clientes a entender tu experiencia"
        />
      </div>

      {/* Required Materials */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="block text-sm font-medium text-foreground">
            Materiales Necesarios
          </label>
          <Button
            variant="outline"
            size="sm"
            onClick={addMaterial}
            iconName="Plus"
            iconPosition="left"
          >
            Agregar
          </Button>
        </div>
        
        {(formData.requiredMaterials || []).map((material, index) => (
          <div key={index} className="flex gap-3 mb-3 p-4 border border-border rounded-lg">
            <div className="flex-1">
              <Input
                placeholder="Nombre del material"
                value={material.name || ''}
                onChange={(e) => handleRequiredMaterialsChange(index, 'name', e.target.value)}
              />
            </div>
            <div className="w-24">
              <Input
                type="number"
                placeholder="€0.00"
                value={material.cost || ''}
                onChange={(e) => handleRequiredMaterialsChange(index, 'cost', e.target.value)}
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => removeMaterial(index)}
              className="text-error hover:text-error"
            >
              <Icon name="Trash2" size={16} />
            </Button>
          </div>
        ))}
        
        {(!formData.requiredMaterials || formData.requiredMaterials.length === 0) && (
          <div className="text-center py-8 text-muted-foreground">
            <Icon name="Package" size={48} className="mx-auto mb-3 opacity-50" />
            <p>No hay materiales agregados</p>
            <p className="text-sm">Agrega los materiales que necesitas para el servicio</p>
          </div>
        )}
      </div>

      {/* Certifications */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">
          Certificaciones y Verificaciones
        </label>
        <div className="space-y-3">
          {certificationTypes.map((cert) => (
            <Checkbox
              key={cert.value}
              label={cert.label}
              checked={(formData.certifications || []).includes(cert.value)}
              onChange={() => handleCertificationToggle(cert.value)}
            />
          ))}
        </div>
      </div>

      {/* Special Requirements */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Requisitos Especiales
        </label>
        <textarea
          className="w-full min-h-24 p-3 border border-border rounded-lg resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="Menciona cualquier requisito especial, restricciones o información adicional importante..."
          value={formData.specialRequirements || ''}
          onChange={(e) => handleInputChange('specialRequirements', e.target.value)}
          maxLength={500}
        />
        <div className="text-right text-sm text-muted-foreground mt-1">
          {(formData.specialRequirements || '').length}/500
        </div>
      </div>

      {/* Additional Services */}
      <div className="space-y-4">
        <h4 className="font-medium text-foreground">Servicios Adicionales</h4>
        
        <Checkbox
          label="Consulta gratuita previa"
          checked={formData.freeConsultation || false}
          onChange={(e) => handleInputChange('freeConsultation', e.target.checked)}
          description="Ofrecer evaluación sin costo antes del servicio"
        />
        
        <Checkbox
          label="Garantía de satisfacción"
          checked={formData.satisfactionGuarantee || false}
          onChange={(e) => handleInputChange('satisfactionGuarantee', e.target.checked)}
          description="Garantizar la calidad del trabajo realizado"
        />
        
        <Checkbox
          label="Servicio de seguimiento"
          checked={formData.followUpService || false}
          onChange={(e) => handleInputChange('followUpService', e.target.checked)}
          description="Contactar al cliente después del servicio"
        />
        
        <Checkbox
          label="Limpieza posterior incluida"
          checked={formData.cleanupIncluded || false}
          onChange={(e) => handleInputChange('cleanupIncluded', e.target.checked)}
          description="Limpiar el área de trabajo al finalizar"
        />
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6">
        <Button
          variant="outline"
          onClick={onPrevious}
          iconName="ArrowLeft"
          iconPosition="left"
        >
          Anterior
        </Button>
        
        <Button
          onClick={onNext}
          iconName="ArrowRight"
          iconPosition="right"
        >
          Vista Previa
        </Button>
      </div>
    </div>
  );
};

export default AdvancedOptionsStep;