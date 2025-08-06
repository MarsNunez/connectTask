import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const BasicInfoStep = ({ formData, updateFormData, onNext }) => {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const serviceCategories = [
    { value: 'limpieza', label: 'Limpieza del Hogar' },
    { value: 'fontaneria', label: 'Fontanería' },
    { value: 'electricidad', label: 'Electricidad' },
    { value: 'jardineria', label: 'Jardinería' },
    { value: 'pintura', label: 'Pintura' },
    { value: 'carpinteria', label: 'Carpintería' },
    { value: 'mudanzas', label: 'Mudanzas' },
    { value: 'reparaciones', label: 'Reparaciones Generales' },
    { value: 'tutoria', label: 'Tutoría' },
    { value: 'cuidado-mascotas', label: 'Cuidado de Mascotas' },
    { value: 'delivery', label: 'Delivery y Mensajería' },
    { value: 'eventos', label: 'Organización de Eventos' }
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFiles = (files) => {
    const fileArray = Array.from(files);
    const validFiles = fileArray.filter(file => 
      file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024
    );

    if (validFiles.length > 0) {
      const newImages = validFiles.slice(0, 6 - formData.images.length).map(file => ({
        id: Date.now() + Math.random(),
        file,
        url: URL.createObjectURL(file),
        name: file.name
      }));

      updateFormData({
        images: [...formData.images, ...newImages]
      });
    }
  };

  const removeImage = (imageId) => {
    const updatedImages = formData.images.filter(img => img.id !== imageId);
    updateFormData({ images: updatedImages });
  };

  const handleInputChange = (field, value) => {
    updateFormData({ [field]: value });
  };

  const isFormValid = () => {
    return formData.title.trim() && 
           formData.category && 
           formData.description.trim().length >= 50;
  };

  return (
    <div className="space-y-6">
      {/* Service Title */}
      <div>
        <Input
          label="Título del Servicio"
          type="text"
          placeholder="Ej: Limpieza profunda de hogar"
          value={formData.title}
          onChange={(e) => handleInputChange('title', e.target.value)}
          required
          maxLength={100}
          description={`${formData.title.length}/100 caracteres`}
        />
      </div>

      {/* Category Selection */}
      <div>
        <Select
          label="Categoría del Servicio"
          placeholder="Selecciona una categoría"
          options={serviceCategories}
          value={formData.category}
          onChange={(value) => handleInputChange('category', value)}
          searchable
          required
        />
      </div>

      {/* Service Description */}
      <div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Descripción del Servicio *
          </label>
          <textarea
            className="w-full min-h-32 p-3 border border-border rounded-lg resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Describe detalladamente tu servicio, qué incluye, tu experiencia y qué hace único tu trabajo..."
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            maxLength={1000}
          />
          <div className="flex justify-between text-sm">
            <span className={`${formData.description.length < 50 ? 'text-error' : 'text-success'}`}>
              Mínimo 50 caracteres
            </span>
            <span className="text-muted-foreground">
              {formData.description.length}/1000
            </span>
          </div>
        </div>
      </div>

      {/* Photo Upload */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">
          Fotos del Servicio
        </label>
        
        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
            dragActive 
              ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Icon name="Upload" size={48} className="mx-auto text-muted-foreground mb-4" />
          <p className="text-foreground font-medium mb-2">
            Arrastra fotos aquí o haz clic para seleccionar
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            Máximo 6 fotos, hasta 5MB cada una
          </p>
          <Button
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            iconName="Camera"
            iconPosition="left"
          >
            Seleccionar Fotos
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />
        </div>

        {/* Image Preview Grid */}
        {formData.images.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
            {formData.images.map((image) => (
              <div key={image.id} className="relative group">
                <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={image.url}
                    alt={image.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  onClick={() => removeImage(image.id)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-error text-error-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Icon name="X" size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Next Button */}
      <div className="flex justify-end pt-6">
        <Button
          onClick={onNext}
          disabled={!isFormValid()}
          iconName="ArrowRight"
          iconPosition="right"
        >
          Continuar
        </Button>
      </div>
    </div>
  );
};

export default BasicInfoStep;