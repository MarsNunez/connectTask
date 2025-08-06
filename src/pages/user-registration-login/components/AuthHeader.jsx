import React, { useState } from 'react';
import { Users } from 'lucide-react';

const AuthHeader = ({ isLogin = false }) => {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center mb-6">
        <div className="bg-gradient-primary p-3 rounded-xl shadow-lg">
          <Users className="w-8 h-8 text-white" />
        </div>
      </div>
      
      <h1 className="text-3xl font-bold text-gradient-green mb-2">
        HELP-PERU
      </h1>
      
      <p className="text-muted-foreground text-lg mb-6">
        {isLogin ? 
          'Bienvenido de vuelta a tu plataforma de servicios' : 
          'Únete a la comunidad de servicios de Perú'
        }
      </p>
      
      <h2 className="text-xl font-semibold text-foreground">
        {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
      </h2>
    </div>
  );
};

export default AuthHeader;