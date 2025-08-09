import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const AuthenticationGuard = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // Check authentication status from localStorage or session
    const checkAuth = () => {
      try {
        const authToken = localStorage.getItem('adminToken');
        const authExpiry = localStorage.getItem('adminTokenExpiry');
        
        if (authToken && authExpiry) {
          const now = new Date()?.getTime();
          const expiryTime = parseInt(authExpiry);
          
          if (now < expiryTime) {
            setIsAuthenticated(true);
          } else {
            // Token expired, clear storage
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminTokenExpiry');
            setIsAuthenticated(false);
          }
        } else {
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Authentication check failed:', error);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex items-center space-x-2 text-muted-foreground">
          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm">Checking authentication...</span>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated, preserving intended destination
  if (!isAuthenticated) {
    return (
      <Navigate 
        to="/admin-login" 
        state={{ from: location?.pathname }} 
        replace 
      />
    );
  }

  // Render protected content if authenticated
  return children;
};

export default AuthenticationGuard;