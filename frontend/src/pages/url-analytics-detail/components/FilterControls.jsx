import React from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const FilterControls = ({ 
  timeRange, 
  onTimeRangeChange, 
  referrerFilter, 
  onReferrerFilterChange,
  onExport 
}) => {
  const timeRangeOptions = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '12m', label: 'Last 12 months' }
  ];

  const referrerOptions = [
    { value: 'all', label: 'All sources' },
    { value: 'direct', label: 'Direct traffic' },
    { value: 'social', label: 'Social media' },
    { value: 'search', label: 'Search engines' },
    { value: 'email', label: 'Email campaigns' },
    { value: 'other', label: 'Other referrers' }
  ];

  return (
    <div className="bg-surface rounded-lg border border-border p-4 mb-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="min-w-0 sm:w-48">
            <Select
              label="Time Range"
              options={timeRangeOptions}
              value={timeRange}
              onChange={onTimeRangeChange}
            />
          </div>
          
          <div className="min-w-0 sm:w-48">
            <Select
              label="Traffic Source"
              options={referrerOptions}
              value={referrerFilter}
              onChange={onReferrerFilterChange}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={onExport}
            iconName="Download"
            iconPosition="left"
            iconSize={16}
            className="flex-1 sm:flex-none"
          >
            Export Data
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FilterControls;