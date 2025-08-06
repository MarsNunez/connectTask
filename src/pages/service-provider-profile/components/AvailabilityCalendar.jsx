import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AvailabilityCalendar = ({ availability, onBookSlot }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);

  const months = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const daysOfWeek = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
    setSelectedDate(null);
    setSelectedTimeSlot(null);
  };

  const isDateAvailable = (date) => {
    if (!date) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (date < today) return false;
    
    const dateString = date.toISOString().split('T')[0];
    return availability[dateString] && availability[dateString].length > 0;
  };

  const isDateSelected = (date) => {
    if (!date || !selectedDate) return false;
    return date.toDateString() === selectedDate.toDateString();
  };

  const handleDateClick = (date) => {
    if (isDateAvailable(date)) {
      setSelectedDate(date);
      setSelectedTimeSlot(null);
    }
  };

  const getAvailableSlots = () => {
    if (!selectedDate) return [];
    const dateString = selectedDate.toISOString().split('T')[0];
    return availability[dateString] || [];
  };

  const handleTimeSlotSelect = (slot) => {
    setSelectedTimeSlot(slot);
  };

  const handleBooking = () => {
    if (selectedDate && selectedTimeSlot) {
      onBookSlot({
        date: selectedDate,
        timeSlot: selectedTimeSlot
      });
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const days = getDaysInMonth(currentDate);

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h2 className="text-2xl font-bold text-foreground mb-6">Disponibilidad</h2>
      
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="outline"
          size="icon"
          onClick={() => navigateMonth(-1)}
        >
          <Icon name="ChevronLeft" size={20} />
        </Button>
        
        <h3 className="text-lg font-semibold text-foreground">
          {months[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h3>
        
        <Button
          variant="outline"
          size="icon"
          onClick={() => navigateMonth(1)}
        >
          <Icon name="ChevronRight" size={20} />
        </Button>
      </div>

      {/* Calendar Grid */}
      <div className="mb-6">
        {/* Days of week header */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {daysOfWeek.map((day) => (
            <div key={day} className="text-center text-sm font-medium text-muted-foreground p-2">
              {day}
            </div>
          ))}
        </div>
        
        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((date, index) => (
            <button
              key={index}
              onClick={() => date && handleDateClick(date)}
              disabled={!date || !isDateAvailable(date)}
              className={`
                aspect-square p-2 text-sm rounded-lg transition-colors
                ${!date ? 'invisible' : ''}
                ${isDateSelected(date) 
                  ? 'bg-primary text-primary-foreground' 
                  : isDateAvailable(date)
                    ? 'bg-muted hover:bg-primary/10 text-foreground'
                    : 'text-muted-foreground cursor-not-allowed'
                }
              `}
            >
              {date && date.getDate()}
            </button>
          ))}
        </div>
      </div>

      {/* Time Slots */}
      {selectedDate && (
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-foreground mb-3">
            Horarios disponibles - {formatDate(selectedDate)}
          </h4>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {getAvailableSlots().map((slot) => (
              <button
                key={slot.id}
                onClick={() => handleTimeSlotSelect(slot)}
                className={`
                  p-3 rounded-lg border text-sm font-medium transition-colors
                  ${selectedTimeSlot?.id === slot.id
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card text-foreground border-border hover:bg-muted'
                  }
                `}
              >
                <div>{slot.time}</div>
                <div className="text-xs opacity-75">{slot.duration}</div>
              </button>
            ))}
          </div>
          
          {getAvailableSlots().length === 0 && (
            <p className="text-muted-foreground text-center py-4">
              No hay horarios disponibles para esta fecha
            </p>
          )}
        </div>
      )}

      {/* Booking Summary */}
      {selectedDate && selectedTimeSlot && (
        <div className="bg-muted rounded-lg p-4 mb-4">
          <h4 className="font-semibold text-foreground mb-2">Resumen de la reserva</h4>
          <div className="space-y-1 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Icon name="Calendar" size={16} />
              <span>{formatDate(selectedDate)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="Clock" size={16} />
              <span>{selectedTimeSlot.time} ({selectedTimeSlot.duration})</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="DollarSign" size={16} />
              <span>Precio estimado: {selectedTimeSlot.price}</span>
            </div>
          </div>
        </div>
      )}

      {/* Book Button */}
      <Button
        variant="default"
        size="lg"
        onClick={handleBooking}
        disabled={!selectedDate || !selectedTimeSlot}
        iconName="Calendar"
        iconPosition="left"
        fullWidth
      >
        Confirmar Reserva
      </Button>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-primary rounded"></div>
          <span className="text-muted-foreground">Seleccionado</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-muted rounded"></div>
          <span className="text-muted-foreground">Disponible</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-muted-foreground/30 rounded"></div>
          <span className="text-muted-foreground">No disponible</span>
        </div>
      </div>
    </div>
  );
};

export default AvailabilityCalendar;