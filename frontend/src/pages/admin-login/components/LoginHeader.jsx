import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <Link 
        to="/url-shortening-homepage" 
        className="inline-flex items-center space-x-2 mb-6 transition-micro hover:opacity-80"
      >
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
          <Icon name="Link" size={24} color="white" strokeWidth={2.5} />
        </div>
        <span className="text-xl font-semibold text-foreground">
          LinkShort
        </span>
      </Link>

      {/* Welcome Message */}
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-foreground mb-2">
          Welcome Back
        </h1>
        <p className="text-muted-foreground">
          Sign in to access your admin dashboard and manage URL analytics
        </p>
      </div>

      {/* Admin Badge */}
      <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-sm font-medium">
        <Icon name="Crown" size={16} />
        <span>Administrator Access</span>
      </div>
    </div>
  );
};

export default LoginHeader;