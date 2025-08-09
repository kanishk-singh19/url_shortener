import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AnalyticsHeader = ({ urlData, onEdit, onDelete, onShare }) => {
  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard?.writeText(text);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="bg-surface rounded-lg border border-border p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Link" size={20} color="white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground">
                URL Analytics
              </h1>
              <p className="text-sm text-muted-foreground">
                Performance insights for your shortened URL
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {/* Short URL */}
            <div className="flex items-center gap-2 p-3 bg-muted rounded-md">
              <Icon name="Link2" size={16} className="text-primary" />
              <span className="font-mono text-sm text-foreground">
                {urlData?.shortUrl}
              </span>
              <Button
                variant="ghost"
                size="xs"
                onClick={() => copyToClipboard(urlData?.shortUrl)}
                iconName="Copy"
                iconSize={14}
              >
                Copy
              </Button>
            </div>

            {/* Original URL */}
            <div className="flex items-start gap-2">
              <Icon name="ExternalLink" size={16} className="text-muted-foreground mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground mb-1">Original URL</p>
                <p className="text-sm text-foreground break-all">
                  {urlData?.originalUrl}
                </p>
              </div>
            </div>

            {/* Metadata */}
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Icon name="Calendar" size={14} />
                <span>Created {formatDate(urlData?.createdAt)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="MousePointer" size={14} />
                <span className="font-medium text-foreground">
                  {urlData?.totalClicks?.toLocaleString()} clicks
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onShare}
            iconName="Share2"
            iconPosition="left"
            iconSize={16}
          >
            Share Report
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onEdit}
            iconName="Edit"
            iconPosition="left"
            iconSize={16}
          >
            Edit
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={onDelete}
            iconName="Trash2"
            iconPosition="left"
            iconSize={16}
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsHeader;