import React from 'react';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  return (
    <div className="text-center mb-12">
      <div className="mb-6">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-elevated">
          <Icon name="Link" size={32} color="white" strokeWidth={2.5} />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
          Shorten Your URLs
          <br />
          <span className="text-primary">Instantly</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Transform long, complex URLs into short, shareable links that are perfect for social media, 
          emails, and anywhere you need clean, professional links.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
        <div className="flex items-center space-x-2">
          <Icon name="Zap" size={16} className="text-warning" />
          <span>Instant Generation</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Shield" size={16} className="text-success" />
          <span>Secure &amp; Private</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="BarChart3" size={16} className="text-primary" />
          <span>Analytics Available</span>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;