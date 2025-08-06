import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const BottomNavigation = () => {
  const location = useLocation();

  const navigationItems = [
    {
      label: 'Inicio',
      path: '/service-discovery-dashboard',
      icon: 'Home',
      badge: null
    },
    {
      label: 'Buscar',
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
      label: 'Cuenta',
      path: '/user-registration-login',
      icon: 'User',
      badge: null
    }
  ];

  const isActive = (path) => {
    if (path === '/service-listing-creation') {
      return location.pathname === '/service-listing-creation' || location.pathname === '/service-provider-profile';
    }
    return location.pathname === path;
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-100 lg:hidden">
      <div className="flex items-center justify-around h-16 px-4">
        {navigationItems.map((item) => {
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center space-y-1 px-3 py-2 rounded-lg transition-colors min-w-0 flex-1 ${
                active
                  ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <div className="relative">
                <Icon 
                  name={item.icon} 
                  size={20} 
                  className={active ? 'text-primary' : 'text-current'}
                />
                {item.badge && (
                  <span className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground text-xs rounded-full h-4 w-4 flex items-center justify-center font-medium">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-xs font-medium truncate ${
                active ? 'text-primary' : 'text-current'
              }`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;