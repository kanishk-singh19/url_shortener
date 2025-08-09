import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ClickTrendsChart = ({ data, timeRange }) => {
  const formatXAxisLabel = (tickItem) => {
    const date = new Date(tickItem);
    if (timeRange === '7d') {
      return date?.toLocaleDateString('en-US', { weekday: 'short' });
    } else if (timeRange === '30d') {
      return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    } else {
      return date?.toLocaleDateString('en-US', { month: 'short' });
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-surface border border-border rounded-lg p-3 shadow-elevated">
          <p className="text-sm font-medium text-foreground mb-1">
            {new Date(label)?.toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
          <p className="text-sm text-primary">
            Clicks: <span className="font-semibold">{payload?.[0]?.value}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-surface rounded-lg border border-border p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Click Trends</h3>
        <div className="text-sm text-muted-foreground">
          Last {timeRange === '7d' ? '7 days' : timeRange === '30d' ? '30 days' : '12 months'}
        </div>
      </div>
      
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgb(226 232 240)" />
            <XAxis 
              dataKey="date" 
              tickFormatter={formatXAxisLabel}
              stroke="rgb(100 116 139)"
              fontSize={12}
            />
            <YAxis 
              stroke="rgb(100 116 139)"
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="clicks" 
              stroke="rgb(37 99 235)" 
              strokeWidth={2}
              dot={{ fill: 'rgb(37 99 235)', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: 'rgb(37 99 235)', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ClickTrendsChart;