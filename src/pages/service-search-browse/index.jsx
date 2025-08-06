import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import DesktopNavigation from '../../components/ui/DesktopNavigation';
import BottomNavigation from '../../components/ui/BottomNavigation';
import QuickActionButton from '../../components/ui/QuickActionButton';

// Import components
import FilterChips from './components/FilterChips';
import FilterOverlay from './components/FilterOverlay';
import ServiceCard from './components/ServiceCard';
import QuickViewModal from './components/QuickViewModal';
import SortDropdown from './components/SortDropdown';
import MapView from './components/MapView';
import SkeletonCard from './components/SkeletonCard';
import DesktopFilters from './components/DesktopFilters';

const ServiceSearchBrowse = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [currentSort, setCurrentSort] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'map'
  const [showFilters, setShowFilters] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  // Filter state
  const [filters, setFilters] = useState({
    categories: [],
    location: { city: 'Madrid', radius: 10 },
    priceRange: { min: 0, max: 500 },
    minRating: 0,
    availability: [],
    certifications: []
  });

  // Mock services data
  const [services, setServices] = useState([
    {
      id: 1,
      title: "Limpieza profunda de hogar",
      providerName: "María González",
      providerAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop",
      rating: 4.9,
      reviewCount: 127,
      startingPrice: 35,
      location: "Chamberí, Madrid",
      distance: 2.3,
      availability: "available",
      isVerified: true,
      isFavorite: false,
      responseTime: "1 hora",
      tags: ["Eco-friendly", "Materiales incluidos", "Fin de semana"],
      description: `Servicio profesional de limpieza profunda para hogares. Incluye limpieza de todas las habitaciones, cocina, baños y áreas comunes. Utilizamos productos ecológicos y seguros para mascotas.`,
      servicesIncluded: [
        "Limpieza de todas las habitaciones",
        "Cocina y electrodomésticos",
        "Baños completos",
        "Aspirado y fregado de suelos"
      ],
      recentReviews: [
        {
          id: 1,
          author: "Ana Martín",
          rating: 5,
          comment: "Excelente trabajo, muy detallista y profesional.",
          date: "2025-01-18"
        },
        {
          id: 2,
          author: "Carlos López",
          rating: 5,
          comment: "Dejó la casa impecable, totalmente recomendable.",
          date: "2025-01-15"
        }
      ]
    },
    {
      id: 2,
      title: "Reparación de fontanería urgente",
      providerName: "José Rodríguez",
      providerAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&h=300&fit=crop",
      rating: 4.7,
      reviewCount: 89,
      startingPrice: 45,
      location: "Salamanca, Madrid",
      distance: 1.8,
      availability: "available",
      isVerified: true,
      isFavorite: true,
      responseTime: "30 minutos",
      tags: ["24/7", "Urgencias", "Garantía"],
      description: `Fontanero profesional con más de 15 años de experiencia. Especializado en reparaciones urgentes, instalaciones y mantenimiento de sistemas de fontanería.`,
      servicesIncluded: [
        "Diagnóstico gratuito",
        "Reparación de fugas",
        "Desatasco de tuberías",
        "Garantía de 6 meses"
      ]
    },
    {
      id: 3,
      title: "Instalación eléctrica y reparaciones",
      providerName: "Elena Fernández",
      providerAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=300&fit=crop",
      rating: 4.8,
      reviewCount: 156,
      startingPrice: 55,
      location: "Retiro, Madrid",
      distance: 3.1,
      availability: "busy",
      isVerified: true,
      isFavorite: false,
      responseTime: "2 horas",
      tags: ["Certificada", "Segura", "Experiencia"],
      description: `Electricista certificada especializada en instalaciones domésticas y comerciales. Trabajo seguro y garantizado con materiales de primera calidad.`
    },
    {
      id: 4,
      title: "Jardinería y mantenimiento de plantas",
      providerName: "Miguel Sánchez",
      providerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
      rating: 4.6,
      reviewCount: 73,
      startingPrice: 30,
      location: "Moncloa, Madrid",
      distance: 4.2,
      availability: "available",
      isVerified: false,
      isFavorite: false,
      responseTime: "4 horas",
      tags: ["Orgánico", "Diseño", "Mantenimiento"],
      description: `Jardinero profesional con experiencia en diseño y mantenimiento de jardines. Especializado en plantas autóctonas y jardinería sostenible.`
    },
    {
      id: 5,
      title: "Pintura interior y exterior",
      providerName: "Carmen Ruiz",
      providerAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&h=300&fit=crop",
      rating: 4.9,
      reviewCount: 201,
      startingPrice: 25,
      location: "Malasaña, Madrid",
      distance: 2.7,
      availability: "available",
      isVerified: true,
      isFavorite: false,
      responseTime: "1 hora",
      tags: ["Acabados premium", "Rápido", "Limpio"],
      description: `Pintora profesional especializada en acabados de alta calidad. Trabajo limpio y eficiente con pinturas ecológicas y duraderas.`
    },
    {
      id: 6,
      title: "Carpintería y muebles a medida",
      providerName: "Antonio García",
      providerAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      rating: 4.8,
      reviewCount: 94,
      startingPrice: 80,
      location: "Lavapiés, Madrid",
      distance: 3.8,
      availability: "available",
      isVerified: true,
      isFavorite: true,
      responseTime: "6 horas",
      tags: ["Artesanal", "Medida", "Calidad"],
      description: `Carpintero artesanal con más de 20 años de experiencia. Especializado en muebles a medida y restauración de muebles antiguos.`
    }
  ]);

  // Get search query from URL params
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const query = urlParams.get('q');
    if (query) {
      setSearchQuery(query);
    }
  }, [location.search]);

  // Filter services based on current filters and search
  const getFilteredServices = useCallback(() => {
    let filtered = [...services];

    // Apply search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(service =>
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.providerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Apply category filter
    if (filters.categories.length > 0) {
      // Mock category mapping
      const categoryMapping = {
        'limpieza': ['limpieza'],
        'fontaneria': ['fontanería', 'reparación'],
        'electricidad': ['eléctrica', 'instalación'],
        'jardineria': ['jardinería', 'plantas'],
        'pintura': ['pintura'],
        'carpinteria': ['carpintería', 'muebles']
      };

      filtered = filtered.filter(service => {
        return filters.categories.some(categoryId => {
          const keywords = categoryMapping[categoryId] || [];
          return keywords.some(keyword =>
            service.title.toLowerCase().includes(keyword)
          );
        });
      });
    }

    // Apply price filter
    if (filters.priceRange.min > 0 || filters.priceRange.max < 500) {
      filtered = filtered.filter(service =>
        service.startingPrice >= filters.priceRange.min &&
        service.startingPrice <= filters.priceRange.max
      );
    }

    // Apply rating filter
    if (filters.minRating > 0) {
      filtered = filtered.filter(service => service.rating >= filters.minRating);
    }

    // Apply verification filter
    if (filters.certifications.includes('verificado')) {
      filtered = filtered.filter(service => service.isVerified);
    }

    // Apply sorting
    switch (currentSort) {
      case 'price-low':
        filtered.sort((a, b) => a.startingPrice - b.startingPrice);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.startingPrice - a.startingPrice);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'distance':
        filtered.sort((a, b) => a.distance - b.distance);
        break;
      case 'newest':
        // Keep original order for newest
        break;
      default: // relevance
        filtered.sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount);
    }

    return filtered;
  }, [services, searchQuery, filters, currentSort]);

  const filteredServices = getFilteredServices();

  // Generate active filters for chips
  const getActiveFilters = () => {
    const active = [];

    filters.categories.forEach(categoryId => {
      const categoryLabels = {
        'limpieza': 'Limpieza',
        'fontaneria': 'Fontanería',
        'electricidad': 'Electricidad',
        'jardineria': 'Jardinería',
        'pintura': 'Pintura',
        'carpinteria': 'Carpintería'
      };
      active.push({
        type: 'category',
        value: categoryId,
        label: categoryLabels[categoryId] || categoryId
      });
    });

    if (filters.location.city) {
      active.push({
        type: 'location',
        value: filters.location.city,
        label: filters.location.city,
        radius: filters.location.radius
      });
    }

    if (filters.priceRange.min > 0 || filters.priceRange.max < 500) {
      active.push({
        type: 'price',
        min: filters.priceRange.min,
        max: filters.priceRange.max
      });
    }

    if (filters.minRating > 0) {
      active.push({
        type: 'rating',
        value: filters.minRating
      });
    }

    filters.certifications.forEach(certId => {
      const certLabels = {
        'verificado': 'Verificado',
        'seguro': 'Con seguro',
        'antecedentes': 'Antecedentes verificados',
        'profesional': 'Certificación profesional'
      };
      active.push({
        type: 'certification',
        value: certId,
        label: certLabels[certId] || certId
      });
    });

    return active;
  };

  const activeFilters = getActiveFilters();

  // Event handlers
  const handleFilterRemove = (filterToRemove) => {
    const newFilters = { ...filters };

    switch (filterToRemove.type) {
      case 'category':
        newFilters.categories = newFilters.categories.filter(id => id !== filterToRemove.value);
        break;
      case 'location':
        newFilters.location = { city: '', radius: 10 };
        break;
      case 'price':
        newFilters.priceRange = { min: 0, max: 500 };
        break;
      case 'rating':
        newFilters.minRating = 0;
        break;
      case 'certification':
        newFilters.certifications = newFilters.certifications.filter(id => id !== filterToRemove.value);
        break;
    }

    setFilters(newFilters);
  };

  const handleClearAllFilters = () => {
    setFilters({
      categories: [],
      location: { city: '', radius: 10 },
      priceRange: { min: 0, max: 500 },
      minRating: 0,
      availability: [],
      certifications: []
    });
  };

  const handleQuickView = (service) => {
    setSelectedService(service);
    setShowQuickView(true);
  };

  const handleBooking = (service) => {
    navigate('/service-listing-creation', { 
      state: { 
        bookingService: service,
        mode: 'booking'
      }
    });
  };

  const handleMessage = (service) => {
    console.log('Send message to:', service.providerName);
    // In a real app, this would open a messaging interface
  };

  const handleLoadMore = () => {
    if (loadingMore || !hasMore) return;
    
    setLoadingMore(true);
    
    // Simulate API call
    setTimeout(() => {
      setPage(prev => prev + 1);
      setLoadingMore(false);
      
      // Simulate no more results after page 3
      if (page >= 2) {
        setHasMore(false);
      }
    }, 1000);
  };

  // Infinite scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop
        >= document.documentElement.offsetHeight - 1000
      ) {
        handleLoadMore();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadingMore, hasMore, page]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <DesktopNavigation />

      <div className="flex">
        {/* Desktop Filters Sidebar */}
        <div className="hidden lg:block">
          <DesktopFilters
            filters={filters}
            onFiltersChange={setFilters}
            resultCount={filteredServices.length}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Filter Chips */}
          <FilterChips
            activeFilters={activeFilters}
            onRemoveFilter={handleFilterRemove}
            onClearAll={handleClearAllFilters}
            resultCount={filteredServices.length}
          />

          {/* Controls Bar */}
          <div className="bg-card border-b border-border px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {/* Mobile Filter Button */}
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(true)}
                  iconName="Filter"
                  iconSize={16}
                  className="lg:hidden"
                >
                  Filtros
                </Button>

                {/* View Mode Toggle */}
                <div className="hidden sm:flex items-center space-x-1 bg-muted rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-md transition-colors ${
                      viewMode === 'grid' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon name="Grid3X3" size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode('map')}
                    className={`p-2 rounded-md transition-colors ${
                      viewMode === 'map' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon name="Map" size={16} />
                  </button>
                </div>
              </div>

              {/* Sort Dropdown */}
              <SortDropdown
                currentSort={currentSort}
                onSortChange={setCurrentSort}
              />
            </div>
          </div>

          {/* Content Area */}
          {viewMode === 'map' ? (
            <MapView
              services={filteredServices}
              isVisible={true}
              onServiceSelect={handleQuickView}
              onClose={() => setViewMode('grid')}
            />
          ) : (
            <div className="p-4">
              {/* Results Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 mb-8">
                {filteredServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    onQuickView={handleQuickView}
                    onBooking={handleBooking}
                    onMessage={handleMessage}
                  />
                ))}

                {/* Loading Skeletons */}
                {loadingMore && (
                  <>
                    {[...Array(4)].map((_, index) => (
                      <SkeletonCard key={`skeleton-${index}`} />
                    ))}
                  </>
                )}
              </div>

              {/* Load More / No Results */}
              {filteredServices.length === 0 && !loading && (
                <div className="text-center py-12">
                  <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    No se encontraron servicios
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Intenta ajustar tus filtros o buscar con términos diferentes.
                  </p>
                  <Button
                    variant="outline"
                    onClick={handleClearAllFilters}
                  >
                    Limpiar filtros
                  </Button>
                </div>
              )}

              {/* End of Results */}
              {!hasMore && filteredServices.length > 0 && (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">
                    Has visto todos los servicios disponibles
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Overlay */}
      <FilterOverlay
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        filters={filters}
        onApplyFilters={setFilters}
      />

      {/* Quick View Modal */}
      <QuickViewModal
        service={selectedService}
        isOpen={showQuickView}
        onClose={() => setShowQuickView(false)}
        onBooking={handleBooking}
        onMessage={handleMessage}
      />

      {/* Navigation Components */}
      <BottomNavigation />
      <QuickActionButton />
    </div>
  );
};

export default ServiceSearchBrowse;