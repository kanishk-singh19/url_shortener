import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import LoginHeader from './components/LoginHeader';
import SecurityBadge from './components/SecurityBadge';
import Icon from '../../components/AppIcon';

const AdminLogin = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const checkExistingAuth = () => {
      try {
        const authToken = localStorage.getItem('adminToken');
        const authExpiry = localStorage.getItem('adminTokenExpiry');
        
        if (authToken && authExpiry) {
          const now = new Date()?.getTime();
          const expiryTime = parseInt(authExpiry);
          
          if (now < expiryTime) {
            // User is already authenticated, redirect to dashboard
            navigate('/admin-dashboard', { replace: true });
            return;
          } else {
            // Token expired, clear storage
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminTokenExpiry');
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        // Clear any corrupted auth data
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminTokenExpiry');
      }
    };

    checkExistingAuth();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      {/* Simplified Header */}
      <header className="fixed top-0 left-0 right-0 z-1000 bg-surface/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo Only */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Icon name="Link" size={20} color="white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-semibold text-foreground">
                LinkShort
              </span>
            </div>

            {/* Back to Home */}
            <Link
              to="/url-shortening-homepage"
              className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-micro rounded-md hover:bg-muted min-h-44"
            >
              <Icon name="ArrowLeft" size={16} />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16 min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Login Header */}
          <LoginHeader />
          
          {/* Login Form */}
          <LoginForm />
          
          {/* Security Badge */}
          <SecurityBadge />
          
          {/* Additional Info */}
          <div className="mt-8 text-center">
            <p className="text-xs text-muted-foreground">
              Need help? Contact support at{' '}
              <a 
                href="mailto:support@linkshort.com" 
                className="text-primary hover:text-primary/80 transition-micro"
              >
                support@linkshort.com
              </a>
            </p>
          </div>
        </div>
      </main>

      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default AdminLogin;