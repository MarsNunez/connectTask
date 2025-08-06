import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const DesktopNavigation = () => {
  const location = useLocation();

  const navigationItems = [
    {
      label: 'Inicio',
      path: '/service-discovery-dashboard',
      icon: 'Home',
      badge: null
    },
    {
      label: 'Buscar Servicios',
      path: '/service-search-browse',
      icon: 'Search',
      badge: null
    },
    {
      label: 'Mis Servicios',
      path: '/service-listing-creation',
      icon: 'Briefcase',
      badge: 2
    },
    {
      label: 'Mi Perfil',
      path: '/service-provider-profile',
      icon: 'UserCheck',
      badge: null
    },
    {
      label: 'Cuenta',
      path: '/user-registration-login',
      icon: 'Settings',
      badge: null
    }
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="hidden lg:block bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-8 h-12">
          {navigationItems.map((item) => {
            const active = isActive(item.path);
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'text-primary bg-primary/10 border-b-2 border-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <div className="relative">
                  <Icon 
                    name={item.icon} 
                    size={16} 
                    className={active ? 'text-primary' : 'text-current'}
                  />
                  {item.badge && (
                    <span className="absolute -top-1 -right-1 bg-secondary text-secondary-foreground text-xs rounded-full h-4 w-4 flex items-center justify-center font-medium">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className={active ? 'text-primary' : 'text-current'}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default DesktopNavigation;