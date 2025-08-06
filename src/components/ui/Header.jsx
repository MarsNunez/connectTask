import React, { useState, useRef, useEffect } from 'react';





const Header = ({ title, showBack = false, onBack, rightElement }) => {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-black/90">
      <div className="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
          {showBack && (
            <button
              onClick={onBack}
              className="p-2 hover:bg-muted rounded-lg transition-colors text-primary"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div>
            <h1 className="text-lg font-semibold text-foreground">
              {title || 'HELP-PERU'}
            </h1>
            <p className="text-sm text-muted-foreground">
              Conectando servicios en Perú
            </p>
          </div>
        </div>
        
        {rightElement && (
          <div className="flex items-center">
            {rightElement}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;