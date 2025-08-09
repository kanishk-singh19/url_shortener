import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ErrorDisplay = ({ shortCode, errorType = 'not_found' }) => {
  const getErrorContent = () => {
    switch (errorType) {
      case 'not_found':
        return {
          icon: 'AlertCircle',
          title: 'Link Not Found',
          message: 'The shortened URL you\'re looking for doesn\'t exist or may have been removed.',
          color: 'text-error'
        };
      case 'expired':
        return {
          icon: 'Clock',
          title: 'Link Expired',
          message: 'This shortened URL has expired and is no longer available.',
          color: 'text-warning'
        };
      case 'invalid':
        return {
          icon: 'XCircle',
          title: 'Invalid Link',
          message: 'The URL format is invalid or contains unsupported characters.',
          color: 'text-error'
        };
      default:
        return {
          icon: 'AlertTriangle',
          title: 'Something Went Wrong',
          message: 'We encountered an unexpected error while processing your request.',
          color: 'text-error'
        };
    }
  };

  const errorContent = getErrorContent();

  return (
    <div className="flex flex-col items-center justify-center space-y-8 text-center">
      {/* Error Icon */}
      <div className={`w-20 h-20 rounded-full bg-muted flex items-center justify-center ${errorContent?.color}`}>
        <Icon name={errorContent?.icon} size={40} strokeWidth={1.5} />
      </div>
      {/* Error Content */}
      <div className="space-y-4 max-w-md">
        <h1 className="text-3xl font-semibold text-foreground">
          {errorContent?.title}
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          {errorContent?.message}
        </p>
        
        {/* Short Code Display */}
        <div className="bg-muted px-4 py-2 rounded-md">
          <p className="text-sm text-muted-foreground">
            Requested short code: <span className="font-mono font-medium text-foreground">{shortCode}</span>
          </p>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm">
        <Button
          variant="default"
          size="lg"
          iconName="Home"
          iconPosition="left"
          iconSize={18}
          className="flex-1"
          asChild
        >
          <Link to="/url-shortening-homepage">
            Go Home
          </Link>
        </Button>
        
        <Button
          variant="outline"
          size="lg"
          iconName="RefreshCw"
          iconPosition="left"
          iconSize={18}
          className="flex-1"
          onClick={() => window.location?.reload()}
        >
          Try Again
        </Button>
      </div>
      {/* Help Section */}
      <div className="mt-8 p-4 bg-muted rounded-lg max-w-md">
        <div className="flex items-start space-x-3">
          <Icon name="HelpCircle" size={20} className="text-muted-foreground mt-0.5" />
          <div className="text-left">
            <h3 className="font-medium text-foreground mb-1">Need Help?</h3>
            <p className="text-sm text-muted-foreground">
              If you believe this is an error, please contact our support team or try creating a new shortened URL.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorDisplay;