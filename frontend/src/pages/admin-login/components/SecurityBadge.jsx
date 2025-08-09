import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadge = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      text: 'SSL Encrypted'
    },
    {
      icon: 'Lock',
      text: 'Secure Authentication'
    },
    {
      icon: 'Eye',
      text: 'Privacy Protected'
    }
  ];

  return (
    <div className="mt-8 pt-6 border-t border-border">
      <div className="text-center mb-4">
        <h3 className="text-sm font-medium text-foreground mb-2">
          Your Security is Our Priority
        </h3>
        <p className="text-xs text-muted-foreground">
          Advanced security measures protect your admin access
        </p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {securityFeatures?.map((feature, index) => (
          <div key={index} className="text-center">
            <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-2">
              <Icon 
                name={feature?.icon} 
                size={14} 
                className="text-success" 
              />
            </div>
            <span className="text-xs text-muted-foreground">
              {feature?.text}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 text-center">
        <div className="inline-flex items-center space-x-1 text-xs text-muted-foreground">
          <Icon name="Calendar" size={12} />
          <span>Last updated: January {new Date()?.getFullYear()}</span>
        </div>
      </div>
    </div>
  );
};

export default SecurityBadge;