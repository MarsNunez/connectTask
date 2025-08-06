import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Checkbox } from '../../components/ui/Checkbox';

// Import components
import AuthHeader from './components/AuthHeader';
import UserTypeToggle from './components/UserTypeToggle';
import SocialLoginButtons from './components/SocialLoginButtons';
import SkillsSelector from './components/SkillsSelector';
import LocationSelector from './components/LocationSelector';
import TestimonialSidebar from './components/TestimonialSidebar';

const UserRegistrationLogin = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('es');
  
  // Form states
  const [userType, setUserType] = useState('client');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    location: '',
    phone: '',
    rememberMe: false,
    agreeTerms: false
  });
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [errors, setErrors] = useState({});

  // Mock credentials for testing
  const mockCredentials = {
    client: { email: 'cliente@taskconnect.es', password: 'Cliente123!' },
    provider: { email: 'proveedor@taskconnect.es', password: 'Proveedor123!' }
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'es';
    setCurrentLanguage(savedLanguage);
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!isLogin) {
      if (!formData.name.trim()) {
        newErrors.name = 'El nombre es obligatorio';
      }
      
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Confirma tu contraseña';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Las contraseñas no coinciden';
      }
      
      if (!formData.location.trim()) {
        newErrors.location = 'La ubicación es obligatoria';
      }
      
      if (!formData.agreeTerms) {
        newErrors.agreeTerms = 'Debes aceptar los términos y condiciones';
      }
      
      if (userType === 'provider' && selectedSkills.length === 0) {
        newErrors.skills = 'Selecciona al menos una habilidad';
      }
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es obligatoria';
    } else if (!isLogin && formData.password.length < 8) {
      newErrors.password = 'La contraseña debe tener al menos 8 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      if (isLogin) {
        // Check mock credentials
        const mockCred = mockCredentials[userType];
        if (formData.email === mockCred.email && formData.password === mockCred.password) {
          // Successful login
          localStorage.setItem('userType', userType);
          localStorage.setItem('isAuthenticated', 'true');
          window.location.href = '/service-discovery-dashboard';
        } else {
          setErrors({
            submit: `Credenciales incorrectas. Usa: ${mockCred.email} / ${mockCred.password}`
          });
        }
      } else {
        // Successful registration
        localStorage.setItem('userType', userType);
        localStorage.setItem('isAuthenticated', 'true');
        window.location.href = '/service-discovery-dashboard';
      }
    } catch (error) {
      setErrors({ submit: 'Error en el servidor. Inténtalo de nuevo.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    setIsLoading(true);
    // Simulate social login
    setTimeout(() => {
      localStorage.setItem('userType', userType);
      localStorage.setItem('isAuthenticated', 'true');
      window.location.href = '/service-discovery-dashboard';
    }, 1500);
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setErrors({});
    setFormData(prev => ({
      ...prev,
      name: '',
      confirmPassword: '',
      location: '',
      phone: '',
      agreeTerms: false
    }));
    setSelectedSkills([]);
  };

  return (
    <div className="min-h-screen bg-background">
      <AuthHeader isLogin={isLogin} />
      
      <div className="flex min-h-[calc(100vh-4rem)]">
        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center p-4 lg:p-8">
          <div className="w-full max-w-md space-y-6">
            {/* Form Header */}
            <div className="text-center space-y-2">
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
                {isLogin ? 'Bienvenido de vuelta' : 'Únete a TaskConnect'}
              </h1>
              <p className="text-muted-foreground">
                {isLogin 
                  ? 'Inicia sesión para acceder a tu cuenta' :'Conecta con profesionales o encuentra trabajo'
                }
              </p>
            </div>

            {/* Auth Toggle */}
            <div className="flex bg-muted rounded-lg p-1">
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  !isLogin
                    ? 'bg-card text-foreground shadow-elevation-1'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Registrarse
              </button>
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  isLogin
                    ? 'bg-card text-foreground shadow-elevation-1'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Iniciar Sesión
              </button>
            </div>

            {/* User Type Selection */}
            {!isLogin && (
              <UserTypeToggle 
                userType={userType} 
                onUserTypeChange={setUserType} 
              />
            )}

            {/* Social Login */}
            <SocialLoginButtons onSocialLogin={handleSocialLogin} />

            {/* Main Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Registration Fields */}
              {!isLogin && (
                <>
                  <Input
                    label="Nombre completo"
                    type="text"
                    placeholder="Tu nombre y apellidos"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    error={errors.name}
                    required
                  />

                  <LocationSelector
                    location={formData.location}
                    onLocationChange={(location) => handleInputChange('location', location)}
                  />
                  {errors.location && (
                    <p className="text-sm text-error mt-1">{errors.location}</p>
                  )}
                </>
              )}

              {/* Common Fields */}
              <Input
                label="Email"
                type="email"
                placeholder="tu@email.com"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                error={errors.email}
                required
              />

              <Input
                label="Contraseña"
                type="password"
                placeholder={isLogin ? "Tu contraseña" : "Mínimo 8 caracteres"}
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                error={errors.password}
                required
              />

              {!isLogin && (
                <Input
                  label="Confirmar contraseña"
                  type="password"
                  placeholder="Repite tu contraseña"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  error={errors.confirmPassword}
                  required
                />
              )}

              {/* Skills Selection for Providers */}
              {!isLogin && userType === 'provider' && (
                <>
                  <SkillsSelector
                    selectedSkills={selectedSkills}
                    onSkillsChange={setSelectedSkills}
                  />
                  {errors.skills && (
                    <p className="text-sm text-error mt-1">{errors.skills}</p>
                  )}
                </>
              )}

              {/* Checkboxes */}
              {isLogin ? (
                <div className="flex items-center justify-between">
                  <Checkbox
                    label="Recordarme"
                    checked={formData.rememberMe}
                    onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
                  />
                  <Link
                    to="/forgot-password"
                    className="text-sm text-primary hover:text-primary/80 transition-colors"
                  >
                    ¿Olvidaste tu contraseña?
                  </Link>
                </div>
              ) : (
                <Checkbox
                  label={
                    <span className="text-sm">
                      Acepto los{' '}
                      <Link to="/terms" className="text-primary hover:text-primary/80">
                        términos y condiciones
                      </Link>{' '}
                      y la{' '}
                      <Link to="/privacy" className="text-primary hover:text-primary/80">
                        política de privacidad
                      </Link>
                    </span>
                  }
                  checked={formData.agreeTerms}
                  onChange={(e) => handleInputChange('agreeTerms', e.target.checked)}
                  error={errors.agreeTerms}
                  required
                />
              )}

              {/* Submit Error */}
              {errors.submit && (
                <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
                  <p className="text-sm text-error">{errors.submit}</p>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                variant="default"
                fullWidth
                loading={isLoading}
                iconName={isLogin ? "LogIn" : "UserPlus"}
                iconPosition="left"
              >
                {isLoading 
                  ? (isLogin ? 'Iniciando sesión...' : 'Creando cuenta...') 
                  : (isLogin ? 'Iniciar Sesión' : 'Comenzar')
                }
              </Button>
            </form>

            {/* Auth Toggle Link */}
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}{' '}
                <button
                  onClick={toggleAuthMode}
                  className="text-primary hover:text-primary/80 font-medium transition-colors"
                >
                  {isLogin ? 'Regístrate aquí' : 'Inicia sesión'}
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Testimonial Sidebar */}
        <TestimonialSidebar />
      </div>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <Link to="/help" className="hover:text-foreground transition-colors">
                Ayuda
              </Link>
              <Link to="/terms" className="hover:text-foreground transition-colors">
                Términos
              </Link>
              <Link to="/privacy" className="hover:text-foreground transition-colors">
                Privacidad
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} className="text-success" />
                <span className="text-sm text-muted-foreground">Conexión segura</span>
              </div>
              <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} TaskConnect
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UserRegistrationLogin;