import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const CategoryGrid = () => {
  const categories = [
    {
      id: 'cleaning',
      name: 'Limpieza',
      icon: 'Sparkles',
      color: 'bg-blue-50 text-blue-600 border-blue-200',
      description: 'Limpieza del hogar y oficina',
      serviceCount: 1250
    },
    {
      id: 'handyman',
      name: 'Manitas',
      icon: 'Wrench',
      color: 'bg-orange-50 text-orange-600 border-orange-200',
      description: 'Reparaciones y mantenimiento',
      serviceCount: 890
    },
    {
      id: 'delivery',
      name: 'Delivery',
      icon: 'Truck',
      color: 'bg-green-50 text-green-600 border-green-200',
      description: 'Envíos y mudanzas',
      serviceCount: 650
    },
    {
      id: 'tutoring',
      name: 'Clases',
      icon: 'GraduationCap',
      color: 'bg-purple-50 text-purple-600 border-purple-200',
      description: 'Tutorías y formación',
      serviceCount: 420
    },
    {
      id: 'gardening',
      name: 'Jardinería',
      icon: 'Flower',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
      description: 'Cuidado de jardines',
      serviceCount: 380
    },
    {
      id: 'beauty',
      name: 'Belleza',
      icon: 'Scissors',
      color: 'bg-pink-50 text-pink-600 border-pink-200',
      description: 'Peluquería y estética',
      serviceCount: 320
    },
    {
      id: 'tech',
      name: 'Tecnología',
      icon: 'Laptop',
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
      description: 'Soporte técnico',
      serviceCount: 280
    },
    {
      id: 'pet',
      name: 'Mascotas',
      icon: 'Heart',
      color: 'bg-red-50 text-red-600 border-red-200',
      description: 'Cuidado de mascotas',
      serviceCount: 190
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
          Explora nuestras categorías
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Encuentra profesionales especializados en cada área
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/service-search-browse?category=${category.id}`}
            className="group"
          >
            <div className={`${category.color} border-2 rounded-xl p-6 transition-all duration-300 hover:shadow-elevation-2 hover:scale-105 cursor-pointer`}>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-white/80">
                  <Icon name={category.icon} size={24} />
                </div>
                <h3 className="font-semibold text-lg mb-2">{category.name}</h3>
                <p className="text-sm opacity-80 mb-3">{category.description}</p>
                <div className="text-xs font-medium opacity-70">
                  {category.serviceCount.toLocaleString()} servicios
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link
          to="/service-search-browse"
          className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 font-medium transition-colors"
        >
          <span>Ver todas las categorías</span>
          <Icon name="ArrowRight" size={16} />
        </Link>
      </div>
    </div>
  );
};

export default CategoryGrid;