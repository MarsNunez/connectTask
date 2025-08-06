import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ServiceRecommendations = () => {
  const [activeTab, setActiveTab] = useState('recommended');

  const recommendedServices = [
    {
      id: 1,
      title: "Limpieza profunda del hogar",
      provider: {
        name: "María González",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        rating: 4.9,
        reviewCount: 127,
        verified: true
      },
      price: 25,
      duration: "2-3 horas",
      category: "Limpieza",
      distance: "1.2 km",
      availability: "Disponible hoy",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=250&fit=crop",
      tags: ["Eco-friendly", "Seguro", "Experiencia 5+ años"]
    },
    {
      id: 2,
      title: "Reparación de fontanería",
      provider: {
        name: "Carlos Ruiz",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        rating: 4.8,
        reviewCount: 89,
        verified: true
      },
      price: 35,
      duration: "1-2 horas",
      category: "Manitas",
      distance: "0.8 km",
      availability: "Disponible mañana",
      image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&h=250&fit=crop",
      tags: ["Urgencias 24h", "Garantía", "Materiales incluidos"]
    },
    {
      id: 3,
      title: "Clases de guitarra personalizadas",
      provider: {
        name: "Ana Martín",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        rating: 5.0,
        reviewCount: 45,
        verified: true
      },
      price: 20,
      duration: "1 hora",
      category: "Clases",
      distance: "2.1 km",
      availability: "Disponible esta semana",
      image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=250&fit=crop",
      tags: ["Todos los niveles", "Online/Presencial", "Método propio"]
    },
    {
      id: 4,
      title: "Cuidado y poda de jardín",
      provider: {
        name: "José López",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        rating: 4.7,
        reviewCount: 156,
        verified: true
      },
      price: 30,
      duration: "2-4 horas",
      category: "Jardinería",
      distance: "1.5 km",
      availability: "Disponible fin de semana",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=250&fit=crop",
      tags: ["Herramientas propias", "Diseño paisajístico", "Mantenimiento"]
    }
  ];

  const nearbyServices = [
    {
      id: 5,
      title: "Delivery express",
      provider: {
        name: "Miguel Torres",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
        rating: 4.6,
        reviewCount: 234,
        verified: true
      },
      price: 8,
      duration: "30-60 min",
      category: "Delivery",
      distance: "0.3 km",
      availability: "Disponible ahora",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop",
      tags: ["Mismo día", "Seguimiento GPS", "Seguro"]
    },
    {
      id: 6,
      title: "Peluquería a domicilio",
      provider: {
        name: "Laura Sánchez",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
        rating: 4.9,
        reviewCount: 78,
        verified: true
      },
      price: 40,
      duration: "1-2 horas",
      category: "Belleza",
      distance: "0.9 km",
      availability: "Disponible hoy",
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=250&fit=crop",
      tags: ["Productos premium", "Domicilio", "Estilista certificada"]
    }
  ];

  const tabs = [
    { id: 'recommended', label: 'Recomendados', count: recommendedServices.length },
    { id: 'nearby', label: 'Cerca de ti', count: nearbyServices.length }
  ];

  const currentServices = activeTab === 'recommended' ? recommendedServices : nearbyServices;

  const ServiceCard = ({ service }) => (
    <div className="bg-card border border-border rounded-xl overflow-hidden shadow-elevation-1 hover:shadow-elevation-2 transition-all duration-300">
      <div className="relative">
        <div className="h-48 overflow-hidden">
          <Image
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="absolute top-3 left-3">
          <span className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
            {service.category}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="bg-white/90 text-foreground px-2 py-1 rounded-full text-xs font-medium">
            {service.distance}
          </span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg text-card-foreground mb-2 line-clamp-2">
          {service.title}
        </h3>

        {/* Provider Info */}
        <div className="flex items-center space-x-3 mb-3">
          <div className="relative">
            <Image
              src={service.provider.avatar}
              alt={service.provider.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            {service.provider.verified && (
              <div className="absolute -bottom-1 -right-1 bg-success text-success-foreground rounded-full p-1">
                <Icon name="Check" size={10} />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-card-foreground truncate">
              {service.provider.name}
            </p>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={14} className="text-yellow-500 fill-current" />
                <span className="text-sm font-medium">{service.provider.rating}</span>
              </div>
              <span className="text-sm text-muted-foreground">
                ({service.provider.reviewCount})
              </span>
            </div>
          </div>
        </div>

        {/* Service Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Precio desde:</span>
            <span className="font-semibold text-foreground">€{service.price}/hora</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Duración:</span>
            <span className="text-foreground">{service.duration}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Disponibilidad:</span>
            <span className="text-success font-medium">{service.availability}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {service.tags.slice(0, 2).map((tag, index) => (
            <span
              key={index}
              className="bg-muted text-muted-foreground px-2 py-1 rounded-full text-xs"
            >
              {tag}
            </span>
          ))}
          {service.tags.length > 2 && (
            <span className="text-muted-foreground text-xs px-2 py-1">
              +{service.tags.length - 2} más
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            iconName="MessageCircle"
            iconPosition="left"
          >
            Contactar
          </Button>
          <Button
            size="sm"
            className="flex-1"
            iconName="Calendar"
            iconPosition="left"
          >
            Reservar
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
            Servicios para ti
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Descubre profesionales altamente valorados en tu área
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-card border border-border rounded-lg p-1 inline-flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.label}
                <span className="ml-2 text-xs opacity-75">({tab.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {currentServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="text-center mt-8">
          <Link to="/service-search-browse">
            <Button
              variant="outline"
              size="lg"
              iconName="Search"
              iconPosition="left"
            >
              Explorar todos los servicios
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceRecommendations;