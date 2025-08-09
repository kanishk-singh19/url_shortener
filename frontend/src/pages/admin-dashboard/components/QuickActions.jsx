import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const QuickActions = ({ onCreateUrl, onExportData }) => {
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);
  const [newUrl, setNewUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateUrl = async (e) => {
    e?.preventDefault();
    if (!newUrl?.trim()) return;

    setIsCreating(true);
    try {
      await onCreateUrl({
        originalUrl: newUrl?.trim(),
        customCode: customCode?.trim() || undefined
      });
      setNewUrl('');
      setCustomCode('');
      setIsCreateFormOpen(false);
    } catch (error) {
      console.error('Failed to create URL:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
      <div className="space-y-4">
        {/* Create New URL Button */}
        <Button
          variant="default"
          fullWidth
          onClick={() => setIsCreateFormOpen(!isCreateFormOpen)}
          iconName="Plus"
          iconPosition="left"
          iconSize={16}
        >
          Create New Short URL
        </Button>

        {/* Create URL Form */}
        {isCreateFormOpen && (
          <form onSubmit={handleCreateUrl} className="space-y-4 p-4 bg-muted rounded-lg">
            <Input
              label="Original URL"
              type="url"
              placeholder="https://example.com/very-long-url"
              value={newUrl}
              onChange={(e) => setNewUrl(e?.target?.value)}
              required
              error={newUrl && !isValidUrl(newUrl) ? 'Please enter a valid URL' : ''}
            />
            
            <Input
              label="Custom Short Code (Optional)"
              type="text"
              placeholder="my-custom-code"
              value={customCode}
              onChange={(e) => setCustomCode(e?.target?.value)}
              description="Leave empty for auto-generated code"
            />
            
            <div className="flex space-x-2">
              <Button
                type="submit"
                variant="default"
                size="sm"
                loading={isCreating}
                disabled={!newUrl?.trim() || !isValidUrl(newUrl)}
                iconName="Check"
                iconPosition="left"
                iconSize={14}
              >
                Create
              </Button>
              
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setIsCreateFormOpen(false);
                  setNewUrl('');
                  setCustomCode('');
                }}
                iconName="X"
                iconPosition="left"
                iconSize={14}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}

        {/* Export Data */}
        <Button
          variant="outline"
          fullWidth
          onClick={onExportData}
          iconName="Download"
          iconPosition="left"
          iconSize={16}
        >
          Export Data
        </Button>

        {/* Quick Stats */}
        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-medium text-foreground mb-3">Quick Stats</h4>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Today</span>
              </div>
              <span className="text-sm font-medium text-foreground">24 URLs</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">This Week</span>
              </div>
              <span className="text-sm font-medium text-foreground">156 URLs</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Icon name="TrendingUp" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Top Performer</span>
              </div>
              <span className="text-sm font-medium text-foreground">2.4K clicks</span>
            </div>
          </div>
        </div>

        {/* Filter Options */}
        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-medium text-foreground mb-3">Quick Filters</h4>
          
          <div className="space-y-2">
            <Button
              variant="ghost"
              size="sm"
              fullWidth
              className="justify-start"
              iconName="Calendar"
              iconPosition="left"
              iconSize={14}
            >
              Created Today
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              fullWidth
              className="justify-start"
              iconName="TrendingUp"
              iconPosition="left"
              iconSize={14}
            >
              High Traffic (&gt;100 clicks)
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              fullWidth
              className="justify-start"
              iconName="AlertCircle"
              iconPosition="left"
              iconSize={14}
            >
              No Clicks Yet
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;