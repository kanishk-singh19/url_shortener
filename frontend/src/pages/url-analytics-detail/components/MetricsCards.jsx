import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsCards = ({ metrics }) => {
  const cards = [
    {
      title: 'Total Clicks',
      value: metrics?.totalClicks?.toLocaleString(),
      icon: 'MousePointer',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      title: 'Daily Average',
      value: metrics?.dailyAverage?.toLocaleString(),
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      title: 'Peak Day',
      value: `${metrics?.peakDay?.clicks} clicks`,
      subtitle: metrics?.peakDay?.date,
      icon: 'Zap',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      title: 'Top Referrer',
      value: metrics?.topReferrer?.source,
      subtitle: `${metrics?.topReferrer?.percentage}% of traffic`,
      icon: 'Globe',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards?.map((card, index) => (
        <div
          key={index}
          className="bg-surface rounded-lg border border-border p-4 hover:shadow-elevated transition-smooth"
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`w-10 h-10 rounded-lg ${card?.bgColor} flex items-center justify-center`}>
              <Icon name={card?.icon} size={20} className={card?.color} />
            </div>
          </div>
          
          <div>
            <p className="text-xs text-muted-foreground mb-1">{card?.title}</p>
            <p className="text-lg font-semibold text-foreground mb-1">
              {card?.value}
            </p>
            {card?.subtitle && (
              <p className="text-xs text-muted-foreground">
                {card?.subtitle}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricsCards;