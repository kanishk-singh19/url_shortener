import React from 'react';
import Icon from '../../../components/AppIcon';

const RedirectLoader = ({ shortCode, isLoading }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      {/* Logo and Brand */}
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shadow-elevated">
          <Icon name="Link" size={28} color="white" strokeWidth={2.5} />
        </div>
        <div className="text-center sm:text-left">
          <h1 className="text-2xl font-semibold text-foreground">LinkShort</h1>
          <p className="text-sm text-muted-foreground">Redirecting you safely...</p>
        </div>
      </div>

      {/* Loading Animation */}
      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-muted rounded-full"></div>
          <div className="absolute top-0 left-0 w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
        
        {/* Status Text */}
        <div className="text-center space-y-2">
          <p className="text-lg font-medium text-foreground">
            {isLoading ? 'Verifying link...' : 'Redirecting...'}
          </p>
          <p className="text-sm text-muted-foreground">
            Short code: <span className="font-mono font-medium text-foreground">{shortCode}</span>
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-xs">
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full animate-pulse" style={{ width: '70%' }}></div>
        </div>
      </div>

      {/* Security Notice */}
      <div className="flex items-center space-x-2 text-xs text-muted-foreground bg-muted px-4 py-2 rounded-md">
        <Icon name="Shield" size={14} />
        <span>Secure redirect in progress</span>
      </div>
    </div>
  );
};

export default RedirectLoader;