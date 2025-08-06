import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialSidebar = () => {
  const testimonials = [
    {
      id: 1,
      name: 'María González',
      role: 'Cliente',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      content: `TaskConnect me ha facilitado mucho la vida. Encontré un fontanero excelente en menos de 30 minutos y el trabajo fue perfecto.`,
      rating: 5,
      service: 'Fontanería'
    },
    {
      id: 2,
      name: 'Carlos Ruiz',
      role: 'Proveedor de Servicios',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      content: `Como electricista, TaskConnect me ha ayudado a conseguir más clientes y gestionar mejor mi agenda. Los pagos son seguros y puntuales.`,
      rating: 5,
      service: 'Electricidad'
    },
    {
      id: 3,
      name: 'Ana Martín',
      role: 'Cliente',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      content: `La calidad de los profesionales es excelente. He contratado servicios de limpieza y jardinería, siempre con resultados perfectos.`,
      rating: 5,
      service: 'Limpieza'
    }
  ];

  const platformStats = [
    { label: 'Profesionales verificados', value: '15,000+', icon: 'UserCheck' },
    { label: 'Servicios completados', value: '250,000+', icon: 'CheckCircle' },
    { label: 'Ciudades activas', value: '50+', icon: 'MapPin' },
    { label: 'Satisfacción promedio', value: '4.9/5', icon: 'Star' }
  ];

  return (
    <div className="hidden lg:block lg:w-96 bg-muted/30 p-8 space-y-8">
      {/* Platform Benefits */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">
          Únete a miles de usuarios satisfechos
        </h2>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          {platformStats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Icon name={stat.icon} size={20} className="text-primary" />
              </div>
              <div className="text-lg font-bold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-foreground">
          Lo que dicen nuestros usuarios
        </h3>
        
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="bg-card rounded-lg p-4 shadow-elevation-1">
            <div className="flex items-start space-x-3 mb-3">
              <Image
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-foreground text-sm">
                    {testimonial.name}
                  </h4>
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Icon key={i} name="Star" size={12} className="text-yellow-500 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  {testimonial.role} • {testimonial.service}
                </p>
              </div>
            </div>
            <p className="text-sm text-foreground leading-relaxed">
              "{testimonial.content}"
            </p>
          </div>
        ))}
      </div>

      {/* Trust Indicators */}
      <div className="bg-card rounded-lg p-4 space-y-3">
        <h4 className="font-medium text-foreground text-sm mb-3">
          Tu seguridad es nuestra prioridad
        </h4>
        
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={16} className="text-success" />
            <span className="text-sm text-foreground">Verificación de identidad</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="CreditCard" size={16} className="text-success" />
            <span className="text-sm text-foreground">Pagos seguros</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="MessageCircle" size={16} className="text-success" />
            <span className="text-sm text-foreground">Soporte 24/7</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Award" size={16} className="text-success" />
            <span className="text-sm text-foreground">Garantía de calidad</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSidebar;