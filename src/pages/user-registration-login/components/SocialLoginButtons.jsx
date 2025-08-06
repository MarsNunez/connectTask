import React from 'react';
import Button from '../../../components/ui/Button';


const SocialLoginButtons = ({ onSocialLogin }) => {
  const socialProviders = [
    {
      provider: 'google',
      label: 'Continuar con Google',
      icon: 'Chrome',
      bgColor: 'bg-white hover:bg-gray-50',
      textColor: 'text-gray-700',
      borderColor: 'border-gray-300'
    },
    {
      provider: 'facebook',
      label: 'Continuar con Facebook',
      icon: 'Facebook',
      bgColor: 'bg-blue-600 hover:bg-blue-700',
      textColor: 'text-white',
      borderColor: 'border-blue-600'
    }
  ];

  return (
    <div className="space-y-3">
      {socialProviders.map((provider) => (
        <Button
          key={provider.provider}
          variant="outline"
          fullWidth
          onClick={() => onSocialLogin(provider.provider)}
          className={`${provider.bgColor} ${provider.textColor} ${provider.borderColor} border`}
          iconName={provider.icon}
          iconPosition="left"
          iconSize={20}
        >
          {provider.label}
        </Button>
      ))}
      
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-card text-muted-foreground">
            o continúa con email
          </span>
        </div>
      </div>
    </div>
  );
};

export default SocialLoginButtons;