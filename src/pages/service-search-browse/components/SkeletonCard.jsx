import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-elevation-1 animate-pulse">
      {/* Image Skeleton */}
      <div className="h-48 bg-muted"></div>
      
      {/* Content Skeleton */}
      <div className="p-4">
        {/* Title and Provider */}
        <div className="space-y-2 mb-3">
          <div className="h-4 bg-muted rounded w-3/4"></div>
          <div className="h-3 bg-muted rounded w-1/2"></div>
        </div>
        
        {/* Rating */}
        <div className="flex items-center space-x-2 mb-3">
          <div className="h-3 bg-muted rounded w-16"></div>
          <div className="h-3 bg-muted rounded w-20"></div>
        </div>
        
        {/* Location */}
        <div className="h-3 bg-muted rounded w-2/3 mb-3"></div>
        
        {/* Price */}
        <div className="h-6 bg-muted rounded w-20 mb-4"></div>
        
        {/* Buttons */}
        <div className="flex space-x-2 mb-3">
          <div className="h-8 bg-muted rounded flex-1"></div>
          <div className="h-8 bg-muted rounded flex-1"></div>
        </div>
        
        {/* Quick Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="h-6 bg-muted rounded w-20"></div>
          <div className="flex space-x-2">
            <div className="h-6 bg-muted rounded w-16"></div>
            <div className="h-6 bg-muted rounded w-16"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;