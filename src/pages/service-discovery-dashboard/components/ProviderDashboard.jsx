import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProviderDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const earnings = {
    week: { amount: 485, change: 12.5, bookings: 8 },
    month: { amount: 2340, change: 8.3, bookings: 32 },
    year: { amount: 28080, change: 15.7, bookings: 384 }
  };

  const currentEarnings = earnings[selectedPeriod];

  const activeBookings = [
    {
      id: 1,
      client: "Isabel Fernández",
      service: "Limpieza profunda",
      date: "Hoy, 14:00",
      status: "confirmed",
      price: 45,
      location: "Calle Mayor, 123"
    },
    {
      id: 2,
      client: "Roberto García",
      service: "Reparación grifo",
      date: "Mañana, 10:30",
      status: "pending",
      price: 35,
      location: "Av. Libertad, 45"
    },
    {
      id: 3,
      client: "Carmen López",
      service: "Clase de guitarra",
      date: "Miércoles, 17:00",
      status: "confirmed",
      price: 25,
      location: "Online"
    }
  ];

  const newRequests = [
    {
      id: 1,
      client: "Pedro Martínez",
      service: "Instalación estantería",
      urgency: "high",
      budget: "50-70€",
      distance: "1.2 km",
      postedTime: "Hace 15 min"
    },
    {
      id: 2,
      client: "Ana Ruiz",
      service: "Limpieza post-obra",
      urgency: "medium",
      budget: "80-120€",
      distance: "2.8 km",
      postedTime: "Hace 1 hora"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'text-success bg-success/10';
      case 'pending': return 'text-warning bg-warning/10';
      case 'completed': return 'text-muted-foreground bg-muted';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'confirmed': return 'Confirmado';
      case 'pending': return 'Pendiente';
      case 'completed': return 'Completado';
      default: return 'Desconocido';
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high': return 'text-error bg-error/10';
      case 'medium': return 'text-warning bg-warning/10';
      case 'low': return 'text-success bg-success/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getUrgencyText = (urgency) => {
    switch (urgency) {
      case 'high': return 'Urgente';
      case 'medium': return 'Moderado';
      case 'low': return 'Flexible';
      default: return 'Normal';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="mb-8">
        <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
          Panel de Proveedor
        </h2>
        <p className="text-muted-foreground">
          Gestiona tus servicios y ganancias
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Earnings Summary */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-xl p-6 shadow-elevation-1">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-card-foreground">
                Resumen de Ganancias
              </h3>
              <div className="flex bg-muted rounded-lg p-1">
                {[
                  { id: 'week', label: 'Semana' },
                  { id: 'month', label: 'Mes' },
                  { id: 'year', label: 'Año' }
                ].map((period) => (
                  <button
                    key={period.id}
                    onClick={() => setSelectedPeriod(period.id)}
                    className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                      selectedPeriod === period.id
                        ? 'bg-card text-card-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {period.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center md:text-left">
                <div className="text-3xl font-bold text-card-foreground mb-1">
                  €{currentEarnings.amount.toLocaleString()}
                </div>
                <div className="flex items-center justify-center md:justify-start space-x-1">
                  <Icon 
                    name={currentEarnings.change > 0 ? "TrendingUp" : "TrendingDown"} 
                    size={16} 
                    className={currentEarnings.change > 0 ? "text-success" : "text-error"} 
                  />
                  <span className={`text-sm font-medium ${
                    currentEarnings.change > 0 ? "text-success" : "text-error"
                  }`}>
                    {currentEarnings.change > 0 ? '+' : ''}{currentEarnings.change}%
                  </span>
                  <span className="text-sm text-muted-foreground">vs anterior</span>
                </div>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-card-foreground mb-1">
                  {currentEarnings.bookings}
                </div>
                <div className="text-sm text-muted-foreground">
                  Servicios completados
                </div>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-card-foreground mb-1">
                  €{Math.round(currentEarnings.amount / currentEarnings.bookings)}
                </div>
                <div className="text-sm text-muted-foreground">
                  Precio promedio
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-xl p-6 shadow-elevation-1">
            <h3 className="text-lg font-semibold text-card-foreground mb-4">
              Acciones Rápidas
            </h3>
            <div className="space-y-3">
              <Link to="/service-listing-creation">
                <Button
                  variant="outline"
                  fullWidth
                  iconName="Plus"
                  iconPosition="left"
                >
                  Crear Servicio
                </Button>
              </Link>
              <Link to="/service-provider-profile">
                <Button
                  variant="outline"
                  fullWidth
                  iconName="Calendar"
                  iconPosition="left"
                >
                  Actualizar Disponibilidad
                </Button>
              </Link>
              <Button
                variant="outline"
                fullWidth
                iconName="BarChart3"
                iconPosition="left"
              >
                Ver Estadísticas
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Bookings */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-elevation-1">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-card-foreground">
              Reservas Activas
            </h3>
            <span className="bg-primary/10 text-primary px-2 py-1 rounded-full text-sm font-medium">
              {activeBookings.length}
            </span>
          </div>

          <div className="space-y-4">
            {activeBookings.map((booking) => (
              <div
                key={booking.id}
                className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-medium text-card-foreground mb-1">
                      {booking.service}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-1">
                      Cliente: {booking.client}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {booking.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-card-foreground">
                      €{booking.price}
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                      {getStatusText(booking.status)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Icon name="Clock" size={14} />
                    <span>{booking.date}</span>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="ghost" iconName="MessageCircle">
                      Chat
                    </Button>
                    <Button size="sm" variant="outline" iconName="MapPin">
                      Ubicación
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-border">
            <Button
              variant="ghost"
              fullWidth
              iconName="Calendar"
              iconPosition="left"
            >
              Ver todas las reservas
            </Button>
          </div>
        </div>

        {/* New Requests */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-elevation-1">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-card-foreground">
              Nuevas Solicitudes
            </h3>
            <span className="bg-secondary/10 text-secondary px-2 py-1 rounded-full text-sm font-medium">
              {newRequests.length} nuevas
            </span>
          </div>

          <div className="space-y-4">
            {newRequests.map((request) => (
              <div
                key={request.id}
                className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-medium text-card-foreground">
                        {request.service}
                      </h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getUrgencyColor(request.urgency)}`}>
                        {getUrgencyText(request.urgency)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Cliente: {request.client}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Icon name="MapPin" size={14} />
                        <span>{request.distance}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="Clock" size={14} />
                        <span>{request.postedTime}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-card-foreground">
                      {request.budget}
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" className="flex-1">
                    Enviar Propuesta
                  </Button>
                  <Button size="sm" variant="outline" iconName="Eye">
                    Ver Detalles
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-border">
            <Button
              variant="ghost"
              fullWidth
              iconName="Search"
              iconPosition="left"
            >
              Buscar más oportunidades
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderDashboard;