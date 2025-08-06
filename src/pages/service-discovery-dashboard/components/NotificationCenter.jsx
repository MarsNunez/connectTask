import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'booking',
      title: 'Nueva reserva confirmada',
      message: 'Isabel Fernández ha confirmado tu servicio de limpieza para hoy a las 14:00',
      time: new Date(Date.now() - 300000), // 5 minutes ago
      read: false,
      actionRequired: true,
      actions: [
        { label: 'Ver detalles', type: 'primary' },
        { label: 'Contactar cliente', type: 'secondary' }
      ]
    },
    {
      id: 2,
      type: 'message',
      title: 'Nuevo mensaje de Roberto García',
      message: 'Hola, ¿podrías llegar un poco antes mañana? Tengo una reunión importante.',
      time: new Date(Date.now() - 1800000), // 30 minutes ago
      read: false,
      actionRequired: true,
      actions: [
        { label: 'Responder', type: 'primary' }
      ]
    },
    {
      id: 3,
      type: 'payment',
      title: 'Pago recibido',
      message: 'Has recibido €45 por el servicio de limpieza completado ayer',
      time: new Date(Date.now() - 3600000), // 1 hour ago
      read: true,
      actionRequired: false
    },
    {
      id: 4,
      type: 'review',
      title: 'Nueva reseña recibida',
      message: 'Carmen López te ha dejado una reseña de 5 estrellas por las clases de guitarra',
      time: new Date(Date.now() - 7200000), // 2 hours ago
      read: true,
      actionRequired: false
    },
    {
      id: 5,
      type: 'opportunity',
      title: 'Nueva oportunidad cerca de ti',
      message: 'Hay una solicitud de instalación de estantería a 1.2 km de tu ubicación',
      time: new Date(Date.now() - 10800000), // 3 hours ago
      read: false,
      actionRequired: true,
      actions: [
        { label: 'Ver solicitud', type: 'primary' },
        { label: 'Enviar propuesta', type: 'secondary' }
      ]
    }
  ]);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'booking': return { name: 'Calendar', color: 'text-primary' };
      case 'message': return { name: 'MessageCircle', color: 'text-blue-600' };
      case 'payment': return { name: 'CreditCard', color: 'text-success' };
      case 'review': return { name: 'Star', color: 'text-yellow-500' };
      case 'opportunity': return { name: 'Briefcase', color: 'text-purple-600' };
      default: return { name: 'Bell', color: 'text-muted-foreground' };
    }
  };

  const formatTime = (date) => {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) {
      return `Hace ${minutes} min`;
    } else if (hours < 24) {
      return `Hace ${hours} h`;
    } else {
      return `Hace ${days} día${days > 1 ? 's' : ''}`;
    }
  };

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-card border border-border rounded-xl shadow-elevation-1">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-card-foreground">
                Centro de Notificaciones
              </h2>
              {unreadCount > 0 && (
                <p className="text-sm text-muted-foreground mt-1">
                  Tienes {unreadCount} notificación{unreadCount > 1 ? 'es' : ''} sin leer
                </p>
              )}
            </div>
            {unreadCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={markAllAsRead}
                iconName="CheckCheck"
                iconPosition="left"
              >
                Marcar todas como leídas
              </Button>
            )}
          </div>
        </div>

        {/* Notifications List */}
        <div className="divide-y divide-border">
          {notifications.map((notification) => {
            const icon = getNotificationIcon(notification.type);
            
            return (
              <div
                key={notification.id}
                className={`p-6 transition-colors hover:bg-muted/50 ${
                  !notification.read ? 'bg-primary/5' : ''
                }`}
              >
                <div className="flex items-start space-x-4">
                  {/* Icon */}
                  <div className={`p-2 rounded-full bg-muted ${icon.color}`}>
                    <Icon name={icon.name} size={20} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className={`font-medium ${
                        !notification.read ? 'text-card-foreground' : 'text-muted-foreground'
                      }`}>
                        {notification.title}
                      </h3>
                      <div className="flex items-center space-x-2 ml-4">
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {formatTime(notification.time)}
                        </span>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                        )}
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {notification.message}
                    </p>

                    {/* Actions */}
                    {notification.actionRequired && notification.actions && (
                      <div className="flex flex-wrap gap-2">
                        {notification.actions.map((action, index) => (
                          <Button
                            key={index}
                            variant={action.type === 'primary' ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => markAsRead(notification.id)}
                          >
                            {action.label}
                          </Button>
                        ))}
                      </div>
                    )}

                    {/* Mark as read button for non-action notifications */}
                    {!notification.read && !notification.actionRequired && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => markAsRead(notification.id)}
                        iconName="Check"
                        iconPosition="left"
                      >
                        Marcar como leída
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border text-center">
          <Button
            variant="ghost"
            iconName="Archive"
            iconPosition="left"
          >
            Ver notificaciones archivadas
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotificationCenter;