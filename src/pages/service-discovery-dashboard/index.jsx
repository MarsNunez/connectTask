import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "../../components/ui/Header";
import DesktopNavigation from "../../components/ui/DesktopNavigation";
import BottomNavigation from "../../components/ui/BottomNavigation";
import QuickActionButton from "../../components/ui/QuickActionButton";
import HeroSearchSection from "./components/HeroSearchSection";
import CategoryGrid from "./components/CategoryGrid";
import ServiceRecommendations from "./components/ServiceRecommendations";
import ProviderDashboard from "./components/ProviderDashboard";
import NotificationCenter from "./components/NotificationCenter";

const ServiceDiscoveryDashboard = () => {
  const [userType, setUserType] = useState("client"); // 'client' or 'provider'
  const [currentLocation, setCurrentLocation] = useState("Madrid, España");
  const [showNotifications, setShowNotifications] = useState(false);
  const location = useLocation();

  // Mock user detection - in real app this would come from authentication
  useEffect(() => {
    // Simulate user type detection based on URL params or user profile
    const urlParams = new URLSearchParams(location.search);
    const type = urlParams.get("type") || "client";
    setUserType(type);
  }, [location]);

  const handleSearch = (query) => {
    // Navigate to search page with query
    window.location.href = `/service-search-browse?q=${encodeURIComponent(
      query
    )}`;
  };

  const handleLocationUpdate = (newLocation) => {
    setCurrentLocation(newLocation);
  };

  const toggleUserType = () => {
    const newType = userType === "client" ? "provider" : "client";
    setUserType(newType);
    // Update URL to reflect user type change
    const url = new URL(window.location);
    url.searchParams.set("type", newType);
    window.history.pushState({}, "", url);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <DesktopNavigation />

      <main className="pb-16 lg:pb-0">
        {/* User Type Toggle - For Demo Purposes */}
        <div className="bg-muted border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">
                  Vista actual:
                </span>
                <span className="font-medium text-foreground">
                  {userType === "client" ? "Cliente" : "Proveedor de Servicios"}
                </span>
              </div>
              <button
                onClick={toggleUserType}
                className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
              >
                Cambiar a {userType === "client" ? "Proveedor" : "Cliente"}
              </button>
            </div>
          </div>
        </div>

        {/* Hero Search Section - Always visible */}
        <HeroSearchSection
          onSearch={handleSearch}
          onLocationUpdate={handleLocationUpdate}
        />

        {/* Conditional Content Based on User Type */}
        {userType === "client" ? (
          <>
            {/* Category Grid */}
            <CategoryGrid />

            {/* Service Recommendations */}
            <ServiceRecommendations />
          </>
        ) : (
          <>
            {/* Provider Dashboard */}
            <ProviderDashboard />

            {/* Notification Center for Providers */}
            <div className="bg-muted/30">
              <NotificationCenter />
            </div>
          </>
        )}

        {/* Trust & Safety Section */}
        <div className="bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl lg:text-3xl font-bold text-card-foreground mb-4">
                Tu seguridad es nuestra prioridad
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Todos nuestros profesionales están verificados y asegurados
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2">
                  Profesionales Verificados
                </h3>
                <p className="text-muted-foreground">
                  Verificación de identidad y antecedentes de todos los
                  proveedores
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                    <path
                      fillRule="evenodd"
                      d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2">
                  Pagos Seguros
                </h3>
                <p className="text-muted-foreground">
                  Sistema de pagos con garantía y protección al comprador
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2">
                  Soporte 24/7
                </h3>
                <p className="text-muted-foreground">
                  Atención al cliente disponible las 24 horas del día
                </p>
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

export default ServiceDiscoveryDashboard;
