import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Icon from '../../../components/AppIcon';

const AnalyticsChart = ({ data, type = 'line', title, height = 300 }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg shadow-elevated p-3">
          <p className="text-sm font-medium text-foreground mb-1">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm text-muted-foreground">
              <span className="font-medium" style={{ color: entry?.color }}>
                {entry?.name}:
              </span>
              {' '}
              {entry?.value?.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const formatXAxisLabel = (tickItem) => {
    const date = new Date(tickItem);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const renderChart = () => {
    if (type === 'bar') {
      return (
        <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis 
            dataKey="date" 
            tickFormatter={formatXAxisLabel}
            stroke="var(--color-muted-foreground)"
            fontSize={12}
          />
          <YAxis 
            stroke="var(--color-muted-foreground)"
            fontSize={12}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar 
            dataKey="clicks" 
            fill="var(--color-primary)" 
            radius={[2, 2, 0, 0]}
            name="Clicks"
          />
        </BarChart>
      );
    }

    return (
      <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis 
          dataKey="date" 
          tickFormatter={formatXAxisLabel}
          stroke="var(--color-muted-foreground)"
          fontSize={12}
        />
        <YAxis 
          stroke="var(--color-muted-foreground)"
          fontSize={12}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line 
          type="monotone" 
          dataKey="clicks" 
          stroke="var(--color-primary)" 
          strokeWidth={2}
          dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
          activeDot={{ r: 6, stroke: 'var(--color-primary)', strokeWidth: 2 }}
          name="Clicks"
        />
      </LineChart>
    );
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <div className="flex items-center space-x-2">
          <button 
            className={`p-2 rounded-md transition-micro ${type === 'line' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
            onClick={() => {}}
          >
            <Icon name="TrendingUp" size={16} />
          </button>
          <button 
            className={`p-2 rounded-md transition-micro ${type === 'bar' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
            onClick={() => {}}
          >
            <Icon name="BarChart3" size={16} />
          </button>
        </div>
      </div>
      <div style={{ width: '100%', height: height }} aria-label={`${title} Chart`}>
        <ResponsiveContainer>
          {renderChart()}
        </ResponsiveContainer>
      </div>
      {/* Chart Summary */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-semibold text-foreground">
              {data?.reduce((sum, item) => sum + item?.clicks, 0)?.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">Total Clicks</p>
          </div>
          
          <div className="text-center">
            <p className="text-2xl font-semibold text-foreground">
              {Math.round(data?.reduce((sum, item) => sum + item?.clicks, 0) / data?.length)?.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">Avg. Daily</p>
          </div>
          
          <div className="text-center">
            <p className="text-2xl font-semibold text-success">
              {Math.max(...data?.map(item => item?.clicks))?.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">Peak Day</p>
          </div>
          
          <div className="text-center">
            <p className="text-2xl font-semibold text-primary">
              +{Math.round(((data?.[data?.length - 1]?.clicks || 0) - (data?.[0]?.clicks || 0)) / (data?.[0]?.clicks || 1) * 100)}%
            </p>
            <p className="text-xs text-muted-foreground">Growth</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsChart;