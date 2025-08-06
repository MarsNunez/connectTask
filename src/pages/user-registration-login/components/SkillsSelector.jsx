import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const SkillsSelector = ({ selectedSkills, onSkillsChange }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const availableSkills = [
    { id: 'limpieza', label: 'Limpieza del hogar', category: 'Hogar' },
    { id: 'fontaneria', label: 'Fontanería', category: 'Mantenimiento' },
    { id: 'electricidad', label: 'Electricidad', category: 'Mantenimiento' },
    { id: 'jardineria', label: 'Jardinería', category: 'Exterior' },
    { id: 'pintura', label: 'Pintura', category: 'Mantenimiento' },
    { id: 'carpinteria', label: 'Carpintería', category: 'Mantenimiento' },
    { id: 'delivery', label: 'Delivery y mensajería', category: 'Transporte' },
    { id: 'tutoria', label: 'Tutoría académica', category: 'Educación' },
    { id: 'cuidado-mascotas', label: 'Cuidado de mascotas', category: 'Cuidados' },
    { id: 'cuidado-ninos', label: 'Cuidado de niños', category: 'Cuidados' },
    { id: 'cocina', label: 'Cocina y catering', category: 'Gastronomía' },
    { id: 'fotografia', label: 'Fotografía', category: 'Creatividad' },
    { id: 'diseno-grafico', label: 'Diseño gráfico', category: 'Creatividad' },
    { id: 'programacion', label: 'Programación', category: 'Tecnología' },
    { id: 'marketing', label: 'Marketing digital', category: 'Negocios' }
  ];

  const filteredSkills = availableSkills.filter(skill =>
    skill.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    skill.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleSkill = (skillId) => {
    const updatedSkills = selectedSkills.includes(skillId)
      ? selectedSkills.filter(id => id !== skillId)
      : [...selectedSkills, skillId];
    onSkillsChange(updatedSkills);
  };

  const groupedSkills = filteredSkills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Selecciona tus habilidades *
        </label>
        <p className="text-sm text-muted-foreground mb-3">
          Elige los servicios que puedes ofrecer (mínimo 1)
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Icon 
          name="Search" 
          size={16} 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
        />
        <input
          type="text"
          placeholder="Buscar habilidades..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      {/* Skills Grid */}
      <div className="max-h-64 overflow-y-auto space-y-4">
        {Object.entries(groupedSkills).map(([category, skills]) => (
          <div key={category}>
            <h4 className="text-sm font-medium text-foreground mb-2 sticky top-0 bg-card py-1">
              {category}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {skills.map((skill) => (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => toggleSkill(skill.id)}
                  className={`p-3 rounded-lg border text-left transition-all duration-200 ${
                    selectedSkills.includes(skill.id)
                      ? 'border-primary bg-primary/5 text-primary' :'border-border bg-card hover:border-primary/50 hover:bg-muted/50 text-foreground'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{skill.label}</span>
                    {selectedSkills.includes(skill.id) && (
                      <Icon name="Check" size={16} className="text-primary" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedSkills.length > 0 && (
        <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
          <p className="text-sm text-success font-medium">
            {selectedSkills.length} habilidad{selectedSkills.length > 1 ? 'es' : ''} seleccionada{selectedSkills.length > 1 ? 's' : ''}
          </p>
        </div>
      )}
    </div>
  );
};

export default SkillsSelector;