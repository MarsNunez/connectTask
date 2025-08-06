import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ReviewsSection = ({ reviews, overallRating, ratingBreakdown }) => {
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');

  const displayedReviews = showAllReviews ? reviews : reviews.slice(0, 3);
  
  const filteredReviews = selectedFilter === 'all' 
    ? displayedReviews 
    : displayedReviews.filter(review => review.rating === parseInt(selectedFilter));

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getRatingPercentage = (rating) => {
    const count = ratingBreakdown[rating] || 0;
    const total = Object.values(ratingBreakdown).reduce((sum, count) => sum + count, 0);
    return total > 0 ? (count / total) * 100 : 0;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h2 className="text-2xl font-bold text-foreground mb-6">Reseñas y Calificaciones</h2>
      
      {/* Rating Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Overall Rating */}
        <div className="text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
            <div className="text-4xl font-bold text-foreground">{overallRating}</div>
            <div>
              <div className="flex items-center mb-1">
                {[...Array(5)].map((_, i) => (
                  <Icon
                    key={i}
                    name="Star"
                    size={20}
                    className={i < Math.floor(overallRating) ? 'text-warning fill-current' : 'text-muted-foreground'}
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                Basado en {reviews.length} reseñas
              </p>
            </div>
          </div>
        </div>

        {/* Rating Breakdown */}
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center gap-3">
              <div className="flex items-center gap-1 w-12">
                <span className="text-sm text-muted-foreground">{rating}</span>
                <Icon name="Star" size={14} className="text-warning fill-current" />
              </div>
              <div className="flex-1 bg-muted rounded-full h-2">
                <div
                  className="bg-warning rounded-full h-2 transition-all duration-300"
                  style={{ width: `${getRatingPercentage(rating)}%` }}
                ></div>
              </div>
              <span className="text-sm text-muted-foreground w-8">
                {ratingBreakdown[rating] || 0}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Button
          variant={selectedFilter === 'all' ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedFilter('all')}
        >
          Todas
        </Button>
        {[5, 4, 3, 2, 1].map((rating) => (
          <Button
            key={rating}
            variant={selectedFilter === rating.toString() ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedFilter(rating.toString())}
          >
            {rating} estrellas
          </Button>
        ))}
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {filteredReviews.map((review) => (
          <div key={review.id} className="border-b border-border pb-6 last:border-b-0 last:pb-0">
            <div className="flex items-start gap-4">
              <Image
                src={review.clientAvatar}
                alt={review.clientName}
                className="w-12 h-12 rounded-full object-cover flex-shrink-0"
              />
              
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                  <div>
                    <h4 className="font-semibold text-foreground">{review.clientName}</h4>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Icon
                            key={i}
                            name="Star"
                            size={14}
                            className={i < review.rating ? 'text-warning fill-current' : 'text-muted-foreground'}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {formatDate(review.date)}
                      </span>
                    </div>
                  </div>
                  
                  {review.serviceType && (
                    <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs">
                      {review.serviceType}
                    </span>
                  )}
                </div>

                <p className="text-muted-foreground mb-3">{review.comment}</p>

                {/* Review Images */}
                {review.images && review.images.length > 0 && (
                  <div className="flex gap-2 mb-3 overflow-x-auto">
                    {review.images.map((image, index) => (
                      <Image
                        key={index}
                        src={image}
                        alt={`Foto de reseña ${index + 1}`}
                        className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                      />
                    ))}
                  </div>
                )}

                {/* Provider Response */}
                {review.providerResponse && (
                  <div className="bg-muted rounded-lg p-4 mt-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon name="MessageSquare" size={16} className="text-primary" />
                      <span className="text-sm font-medium text-foreground">Respuesta del proveedor</span>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(review.providerResponse.date)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.providerResponse.message}</p>
                  </div>
                )}

                {/* Helpful Actions */}
                <div className="flex items-center gap-4 mt-3">
                  <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Icon name="ThumbsUp" size={14} />
                    <span>Útil ({review.helpfulCount})</span>
                  </button>
                  
                  <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Icon name="Flag" size={14} />
                    <span>Reportar</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Show More Button */}
      {reviews.length > 3 && (
        <div className="text-center mt-6">
          <Button
            variant="outline"
            onClick={() => setShowAllReviews(!showAllReviews)}
            iconName={showAllReviews ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            {showAllReviews ? 'Ver menos reseñas' : `Ver todas las reseñas (${reviews.length})`}
          </Button>
        </div>
      )}

      {filteredReviews.length === 0 && (
        <div className="text-center py-12">
          <Icon name="MessageSquare" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No hay reseñas que coincidan con el filtro seleccionado</p>
        </div>
      )}
    </div>
  );
};

export default ReviewsSection;