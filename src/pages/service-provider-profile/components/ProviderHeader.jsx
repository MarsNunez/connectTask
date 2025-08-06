import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProviderHeader = ({ provider, onBookNow, onMessage }) => {
  const [isFollowing, setIsFollowing] = useState(false);

  const handleFollowToggle = () => {
    setIsFollowing(!isFollowing);
  };

  return (
    <div className="bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          {/* Provider Info */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 flex-1">
            <div className="relative">
              <Image
                src={provider.avatar}
                alt={provider.name}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-primary/20"
              />
              {provider.isOnline && (
                <div className="absolute bottom-2 right-2 w-6 h-6 bg-success rounded-full border-2 border-card flex items-center justify-center">
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                </div>
              )}
            </div>

            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground">{provider.name}</h1>
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  {provider.verificationBadges.map((badge) => (
                    <div
                      key={badge.type}
                      className="flex items-center gap-1 bg-success/10 text-success px-2 py-1 rounded-full text-xs font-medium"
                      title={badge.description}
                    >
                      <Icon name={badge.icon} size={12} />
                      <span>{badge.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-muted-foreground mb-3">{provider.title}</p>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={16}
                        className={i < Math.floor(provider.rating) ? 'text-warning fill-current' : 'text-muted-foreground'}
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-foreground">{provider.rating}</span>
                  <span className="text-muted-foreground">({provider.reviewCount} reseñas)</span>
                </div>

                <div className="flex items-center gap-1 text-muted-foreground">
                  <Icon name="CheckCircle" size={16} className="text-success" />
                  <span>{provider.completionRate}% completado</span>
                </div>

                <div className="flex items-center gap-1 text-muted-foreground">
                  <Icon name="MapPin" size={16} />
                  <span>{provider.location}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Icon name="Clock" size={14} />
                  <span>Responde en {provider.responseTime}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Icon name="Calendar" size={14} />
                  <span>Miembro desde {provider.memberSince}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Icon name="Award" size={14} />
                  <span>{provider.totalJobs} trabajos completados</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto lg:w-64">
            <Button
              variant="default"
              size="lg"
              onClick={onBookNow}
              iconName="Calendar"
              iconPosition="left"
              fullWidth
            >
              Reservar Ahora
            </Button>
            
            <div className="flex gap-3">
              <Button
                variant="outline"
                size="lg"
                onClick={onMessage}
                iconName="MessageCircle"
                iconPosition="left"
                fullWidth
              >
                Mensaje
              </Button>
              
              <Button
                variant={isFollowing ? "default" : "outline"}
                size="lg"
                onClick={handleFollowToggle}
                iconName={isFollowing ? "UserCheck" : "UserPlus"}
                iconPosition="left"
                fullWidth
              >
                {isFollowing ? 'Siguiendo' : 'Seguir'}
              </Button>
            </div>

            <div className="bg-muted rounded-lg p-4 mt-2">
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">{provider.priceRange}</div>
                <div className="text-sm text-muted-foreground">Rango de precios</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderHeader;