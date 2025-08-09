import React from 'react';
import Icon from '../../../components/AppIcon';

const RedirectSuccess = ({ originalUrl, shortCode }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 text-center">
      {/* Success Icon */}
      <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center shadow-elevated">
        <Icon name="CheckCircle" size={40} color="white" strokeWidth={2} />
      </div>

      {/* Success Content */}
      <div className="space-y-4 max-w-lg">
        <h1 className="text-3xl font-semibold text-foreground">
          Redirect Successful
        </h1>
        <p className="text-muted-foreground">
          You will be redirected to your destination in just a moment.
        </p>
        
        {/* URL Display */}
        <div className="bg-muted p-4 rounded-lg space-y-2">
          <div className="text-sm text-muted-foreground">
            Short code: <span className="font-mono font-medium text-foreground">{shortCode}</span>
          </div>
          <div className="text-sm text-muted-foreground">
            Destination: 
            <div className="mt-1 p-2 bg-surface rounded border font-mono text-xs text-foreground break-all">
              {originalUrl}
            </div>
          </div>
        </div>
      </div>

      {/* Redirect Animation */}
      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
        <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
        <span>Redirecting now...</span>
      </div>

      {/* Security Badge */}
      <div className="flex items-center space-x-2 text-xs text-muted-foreground bg-success/10 px-4 py-2 rounded-md">
        <Icon name="Shield" size={14} className="text-success" />
        <span>Secure redirect verified</span>
      </div>
    </div>
  );
};

export default RedirectSuccess;