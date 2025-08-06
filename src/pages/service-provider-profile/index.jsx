import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import DesktopNavigation from '../../components/ui/DesktopNavigation';
import BottomNavigation from '../../components/ui/BottomNavigation';
import QuickActionButton from '../../components/ui/QuickActionButton';
import ProviderHeader from './components/ProviderHeader';
import PortfolioGallery from './components/PortfolioGallery';
import ServicesOffered from './components/ServicesOffered';
import ReviewsSection from './components/ReviewsSection';
import AboutSection from './components/AboutSection';
import AvailabilityCalendar from './components/AvailabilityCalendar';
import LocationMap from './components/LocationMap';
import QuickBookingWidget from './components/QuickBookingWidget';

const ServiceProviderProfile = () => {
  const { providerId } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [showBookingModal, setShowBookingModal] = useState(false);

  // Mock provider data
  const providerData = {
    id: "provider-001",
    name: "Carlos Rodríguez Martín",
    title: "Fontanero Profesional Certificado",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    rating: 4.8,
    reviewCount: 127,
    completionRate: 98,
    location: "Madrid Centro, España",
    isOnline: true,
    responseTime: "2 horas",
    memberSince: "2019",
    totalJobs: 342,
    priceRange: "€25-85/hora",
    yearsExperience: 8,
    repeatClients: 85,
    verificationBadges: [
      { type: 'background', icon: 'Shield', label: 'Verificado', description: 'Antecedentes verificados' },
      { type: 'insurance', icon: 'Umbrella', label: 'Asegurado', description: 'Seguro de responsabilidad civil' },
      { type: 'certified', icon: 'Award', label: 'Certificado', description: 'Certificación profesional' }
    ],
    description: `Soy Carlos, un fontanero profesional con más de 8 años de experiencia en el sector. Me especializo en reparaciones de emergencia, instalaciones de baños completos y mantenimiento preventivo de sistemas de fontanería.

Mi pasión por este trabajo comenzó cuando ayudé a mi padre en su taller siendo adolescente. Desde entonces, he trabajado en proyectos residenciales y comerciales, siempre priorizando la calidad y la satisfacción del cliente.

Cuento con todas las certificaciones necesarias y un seguro de responsabilidad civil que protege tanto a mis clientes como a mí. Mi objetivo es resolver sus problemas de fontanería de manera eficiente y duradera, utilizando siempre materiales de primera calidad.

Ofrezco servicio de emergencia 24/7 para situaciones urgentes como fugas importantes o problemas de calefacción en invierno. Mi compromiso es llegar rápido y solucionar el problema de forma definitiva.`,
    specializations: [
      'Reparación de fugas', 'Instalación de baños', 'Calefacción', 'Desatascos',
      'Fontanería de emergencia', 'Mantenimiento preventivo', 'Instalaciones nuevas'
    ],
    certifications: [
      { name: 'Certificado Profesional de Fontanería', issuer: 'Colegio Profesional', year: '2019', verified: true },
      { name: 'Curso de Calefacción y Climatización', issuer: 'Instituto Técnico', year: '2021', verified: true },
      { name: 'Seguridad en el Trabajo', issuer: 'Prevención Laboral', year: '2022', verified: true }
    ],
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Intermedio' },
      { name: 'Francés', level: 'Básico' }
    ],
    workingHours: {
      lunes: { isWorking: true, start: '08:00', end: '18:00' },
      martes: { isWorking: true, start: '08:00', end: '18:00' },
      miércoles: { isWorking: true, start: '08:00', end: '18:00' },
      jueves: { isWorking: true, start: '08:00', end: '18:00' },
      viernes: { isWorking: true, start: '08:00', end: '17:00' },
      sábado: { isWorking: true, start: '09:00', end: '14:00' },
      domingo: { isWorking: false }
    },
    address: "Calle Gran Vía 45, 3º B",
    city: "Madrid",
    country: "España",
    coordinates: { lat: 40.4168, lng: -3.7038 },
    serviceRadius: 25,
    transportMethod: "Furgoneta equipada con herramientas",
    availability: "Lun-Sáb, emergencias 24/7",
    emergencyService: true
  };

  const portfolioData = [
    {
      id: 1,
      title: "Renovación completa de baño",
      description: "Instalación completa de baño con ducha italiana y grifería moderna",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=400&fit=crop",
      category: "Instalaciones",
      date: "Marzo 2024"
    },
    {
      id: 2,
      title: "Reparación de fuga urgente",
      description: "Reparación de tubería principal en cocina, trabajo realizado en 2 horas",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
      category: "Reparaciones",
      date: "Febrero 2024"
    },
    {
      id: 3,
      title: "Instalación de calefacción",
      description: "Sistema de calefacción por suelo radiante en vivienda de 120m²",
      image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=400&h=400&fit=crop",
      category: "Calefacción",
      date: "Enero 2024"
    },
    {
      id: 4,
      title: "Mantenimiento preventivo",
      description: "Revisión anual de instalaciones en edificio de oficinas",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=400&fit=crop",
      category: "Mantenimiento",
      date: "Diciembre 2023"
    },
    {
      id: 5,
      title: "Desatasco de tuberías",
      description: "Limpieza profunda de tuberías con equipo especializado",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=400&fit=crop",
      category: "Desatascos",
      date: "Noviembre 2023"
    },
    {
      id: 6,
      title: "Instalación de grifería",
      description: "Cambio de grifería completa en cocina con sistema de ahorro de agua",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=400&fit=crop",
      category: "Instalaciones",
      date: "Octubre 2023"
    }
  ];

  const servicesData = [
    {
      id: 1,
      title: "Reparación de Fugas",
      description: "Detección y reparación de fugas en tuberías, grifos y sistemas de fontanería. Servicio de emergencia disponible 24/7.",
      price: "€35",
      unit: "hora",
      duration: "1-3 horas",
      rating: 4.9,
      reviewCount: 45,
      availability: "available",
      features: ["Emergencia 24/7", "Detección con cámara", "Garantía 2 años"],
      includes: [
        "Diagnóstico completo del problema",
        "Reparación con materiales de calidad",
        "Limpieza del área de trabajo",
        "Garantía de 2 años en reparaciones"
      ],
      requirements: [
        "Acceso libre a la zona afectada",
        "Corte de agua si es necesario",
        "Espacio para herramientas y materiales"
      ]
    },
    {
      id: 2,
      title: "Instalación de Baños",
      description: "Instalación completa de baños incluyendo sanitarios, grifería, azulejos y sistemas de ventilación.",
      price: "€850",
      unit: "proyecto",
      duration: "3-5 días",
      rating: 4.8,
      reviewCount: 23,
      availability: "available",
      features: ["Diseño personalizado", "Materiales incluidos", "Garantía 5 años"],
      includes: [
        "Diseño y planificación del proyecto",
        "Demolición si es necesaria",
        "Instalación completa de sanitarios",
        "Azulejado y acabados",
        "Pruebas de funcionamiento"
      ],
      requirements: [
        "Planos del espacio disponible",
        "Acceso para materiales pesados",
        "Corte de suministros durante instalación",
        "Selección previa de materiales"
      ]
    },
    {
      id: 3,
      title: "Mantenimiento de Calefacción",
      description: "Revisión, mantenimiento y reparación de sistemas de calefacción y agua caliente sanitaria.",
      price: "€65",
      unit: "visita",
      duration: "2-4 horas",
      rating: 4.7,
      reviewCount: 31,
      availability: "busy",
      features: ["Revisión completa", "Certificado oficial", "Consejos de eficiencia"],
      includes: [
        "Inspección visual del sistema",
        "Limpieza de componentes",
        "Verificación de presiones",
        "Certificado de mantenimiento",
        "Recomendaciones de mejora"
      ],
      requirements: [
        "Acceso a sala de calderas",
        "Historial de mantenimientos previos",
        "Manual de la caldera si disponible"
      ]
    },
    {
      id: 4,
      title: "Desatascos Profesionales",
      description: "Desatasco de tuberías, desagües y sistemas de evacuación con equipos especializados.",
      price: "€45",
      unit: "servicio",
      duration: "1-2 horas",
      rating: 4.9,
      reviewCount: 67,
      availability: "available",
      features: ["Equipo especializado", "Sin químicos dañinos", "Limpieza incluida"],
      includes: [
        "Diagnóstico con cámara si necesario",
        "Desatasco con equipos profesionales",
        "Limpieza posterior del área",
        "Consejos de prevención"
      ],
      requirements: [
        "Acceso a registros y desagües",
        "Información sobre el tipo de atasco",
        "Retirada de objetos del área"
      ]
    }
  ];

  const reviewsData = [
    {
      id: 1,
      clientName: "María González",
      clientAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      date: "2024-03-15",
      serviceType: "Reparación de Fugas",
      comment: "Excelente servicio. Carlos llegó puntual y solucionó la fuga en mi cocina muy rápidamente. Muy profesional y limpio en su trabajo. Lo recomiendo sin dudas.",
      images: ["https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=200&h=200&fit=crop"],
      helpfulCount: 12,
      providerResponse: {
        date: "2024-03-16",
        message: "Muchas gracias María por tu confianza. Me alegra haber podido resolver el problema rápidamente. No dudes en contactarme para cualquier necesidad futura."
      }
    },
    {
      id: 2,
      clientName: "Javier Martín",
      clientAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      date: "2024-03-10",
      serviceType: "Instalación de Baños",
      comment: "Renovación completa de mi baño. El trabajo fue impecable, terminó en el tiempo acordado y el resultado superó mis expectativas. Carlos es muy detallista y profesional.",
      images: [
        "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=200&h=200&fit=crop",
        "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=200&h=200&fit=crop"
      ],
      helpfulCount: 8,
      providerResponse: {
        date: "2024-03-11",
        message: "Gracias Javier. Fue un placer trabajar en tu proyecto. El resultado final quedó exactamente como habíamos planificado. ¡Disfruta tu nuevo baño!"
      }
    },
    {
      id: 3,
      clientName: "Ana Ruiz",
      clientAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      rating: 4,
      date: "2024-03-05",
      serviceType: "Mantenimiento de Calefacción",
      comment: "Servicio de mantenimiento muy completo. Carlos revisó toda la instalación y me explicó todo detalladamente. Precio justo y trabajo profesional.",
      helpfulCount: 5
    },
    {
      id: 4,
      clientName: "Roberto Silva",
      clientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      date: "2024-02-28",
      serviceType: "Desatascos Profesionales",
      comment: "Problema resuelto en menos de una hora. Carlos trajo todo el equipo necesario y dejó todo limpio. Servicio de emergencia excelente, llegó muy rápido.",
      helpfulCount: 15,
      providerResponse: {
        date: "2024-03-01",
        message: "Muchas gracias Roberto. Los problemas de desatascos pueden ser muy molestos, me alegra haber podido solucionarlo rápidamente."
      }
    },
    {
      id: 5,
      clientName: "Carmen López",
      clientAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      date: "2024-02-20",
      serviceType: "Reparación de Fugas",
      comment: "Carlos solucionó una fuga muy complicada que otros fontaneros no habían podido arreglar. Muy profesional, puntual y con precios justos. Lo llamaré para futuros trabajos.",
      helpfulCount: 9
    }
  ];

  const ratingBreakdown = {
    5: 89,
    4: 28,
    3: 7,
    2: 2,
    1: 1
  };

  const availabilityData = {
    '2024-07-23': [
      { id: 1, time: '09:00', duration: '2h', price: '€70' },
      { id: 2, time: '11:00', duration: '2h', price: '€70' },
      { id: 3, time: '15:00', duration: '3h', price: '€105' }
    ],
    '2024-07-24': [
      { id: 4, time: '10:00', duration: '2h', price: '€70' },
      { id: 5, time: '14:00', duration: '4h', price: '€140' }
    ],
    '2024-07-25': [
      { id: 6, time: '08:00', duration: '3h', price: '€105' },
      { id: 7, time: '16:00', duration: '2h', price: '€70' }
    ],
    '2024-07-26': [
      { id: 8, time: '09:00', duration: '2h', price: '€70' },
      { id: 9, time: '11:00', duration: '2h', price: '€70' },
      { id: 10, time: '14:00', duration: '3h', price: '€105' },
      { id: 11, time: '17:00', duration: '1h', price: '€35' }
    ],
    '2024-07-29': [
      { id: 12, time: '10:00', duration: '4h', price: '€140' },
      { id: 13, time: '15:00', duration: '2h', price: '€70' }
    ],
    '2024-07-30': [
      { id: 14, time: '09:00', duration: '3h', price: '€105' },
      { id: 15, time: '13:00', duration: '2h', price: '€70' },
      { id: 16, time: '16:00', duration: '2h', price: '€70' }
    ]
  };

  const handleBookNow = () => {
    setShowBookingModal(true);
  };

  const handleMessage = () => {
    // Redirect to messaging system
    console.log('Opening message dialog...');
  };

  const handleBookService = (service) => {
    console.log('Booking service:', service);
    setShowBookingModal(true);
  };

  const handleBookSlot = (booking) => {
    console.log('Booking slot:', booking);
    alert(`Reserva confirmada para ${booking.date.toLocaleDateString('es-ES')} a las ${booking.timeSlot.time}`);
  };

  const handleQuickBook = (booking) => {
    console.log('Quick booking:', booking);
    alert(`Reserva rápida procesada. Te contactaremos pronto para confirmar los detalles.`);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <DesktopNavigation />
      
      <main className="pb-20 lg:pb-8">
        {/* Provider Header */}
        <ProviderHeader 
          provider={providerData}
          onBookNow={handleBookNow}
          onMessage={handleMessage}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Portfolio Gallery */}
              <PortfolioGallery portfolio={portfolioData} />

              {/* Services Offered */}
              <ServicesOffered 
                services={servicesData}
                onBookService={handleBookService}
              />

              {/* Reviews Section */}
              <ReviewsSection 
                reviews={reviewsData}
                overallRating={providerData.rating}
                ratingBreakdown={ratingBreakdown}
              />

              {/* About Section */}
              <AboutSection provider={providerData} />

              {/* Availability Calendar - Mobile */}
              <div className="lg:hidden">
                <AvailabilityCalendar 
                  availability={availabilityData}
                  onBookSlot={handleBookSlot}
                />
              </div>

              {/* Location Map */}
              <LocationMap provider={providerData} />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Booking Widget */}
              <QuickBookingWidget 
                services={servicesData}
                onQuickBook={handleQuickBook}
              />

              {/* Availability Calendar - Desktop */}
              <div className="hidden lg:block">
                <AvailabilityCalendar 
                  availability={availabilityData}
                  onBookSlot={handleBookSlot}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <BottomNavigation />
      <QuickActionButton />
    </div>
  );
};

export default ServiceProviderProfile;