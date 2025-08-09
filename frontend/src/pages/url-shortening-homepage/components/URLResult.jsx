import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const URLResult = ({ originalUrl, shortUrl, onReset }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = shortUrl;
      document.body?.appendChild(textArea);
      textArea?.select();
      document.execCommand('copy');
      document.body?.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleVisitUrl = () => {
    window.open(shortUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 p-6 bg-surface border border-border rounded-lg shadow-subtle">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="CheckCircle" size={20} className="text-success" />
        <h3 className="text-lg font-semibold text-foreground">URL Shortened Successfully!</h3>
      </div>
      
      <div className="space-y-4">
        {/* Original URL */}
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">
            Original URL:
          </label>
          <div className="p-3 bg-muted rounded-md border">
            <p className="text-sm text-foreground break-all">{originalUrl}</p>
          </div>
        </div>

        {/* Shortened URL */}
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">
            Shortened URL:
          </label>
          <div className="flex items-center space-x-2">
            <div className="flex-1 p-3 bg-primary/5 border border-primary/20 rounded-md">
              <p className="text-sm font-mono text-primary break-all">{shortUrl}</p>
            </div>
            <Button
              variant="outline"
              size="default"
              onClick={handleCopy}
              iconName={copied ? "Check" : "Copy"}
              iconPosition="left"
              className={copied ? "text-success border-success" : ""}
            >
              {copied ? 'Copied!' : 'Copy'}
            </Button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button
            variant="default"
            onClick={handleVisitUrl}
            iconName="ExternalLink"
            iconPosition="left"
            className="flex-1"
          >
            Visit Short URL
          </Button>
          <Button
            variant="outline"
            onClick={onReset}
            iconName="RotateCcw"
            iconPosition="left"
            className="flex-1"
          >
            Shorten Another URL
          </Button>
        </div>
      </div>
    </div>
  );
};

export default URLResult;