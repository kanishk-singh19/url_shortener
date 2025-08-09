import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustFeatures = [
    {
      icon: 'Shield',
      title: 'SSL Secured',
      description: 'Your data is protected with 256-bit encryption'
    },
    {
      icon: 'Eye',
      title: 'Privacy First',
      description: 'We never store or share your personal information'
    },
    {
      icon: 'Zap',
      title: 'Lightning Fast',
      description: 'Generate short URLs in milliseconds'
    },
    {
      icon: 'BarChart3',
      title: 'Analytics Ready',
      description: 'Track clicks and performance (Admin access)'
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mt-16">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Why Choose LinkShort?
        </h2>
        <p className="text-muted-foreground">
          Trusted by thousands of users worldwide for reliable URL shortening
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {trustFeatures?.map((feature, index) => (
          <div
            key={index}
            className="text-center p-6 bg-surface border border-border rounded-lg hover:shadow-elevated transition-smooth"
          >
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name={feature?.icon} size={24} className="text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">{feature?.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {feature?.description}
            </p>
          </div>
        ))}
      </div>
      {/* SSL Badge */}
      <div className="flex items-center justify-center mt-8 space-x-4">
        <div className="flex items-center space-x-2 px-4 py-2 bg-success/10 border border-success/20 rounded-full">
          <Icon name="Lock" size={16} className="text-success" />
          <span className="text-sm font-medium text-success">SSL Protected</span>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full">
          <Icon name="Users" size={16} className="text-primary" />
          <span className="text-sm font-medium text-primary">10,000+ Users</span>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;