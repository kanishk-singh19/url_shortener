import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const URLInputForm = ({ onSubmit, isLoading }) => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const validateURL = (inputUrl) => {
    try {
      const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
      if (!inputUrl?.trim()) {
        return 'Please enter a URL';
      }
      if (!urlPattern?.test(inputUrl)) {
        return 'Please enter a valid URL';
      }
      return '';
    } catch (err) {
      return 'Invalid URL format';
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    const validationError = validateURL(url);
    
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    
    // Ensure URL has protocol
    let formattedUrl = url?.trim();
    if (!formattedUrl?.startsWith('http://') && !formattedUrl?.startsWith('https://')) {
      formattedUrl = 'https://' + formattedUrl;
    }
    
    onSubmit(formattedUrl);
  };

  const handleInputChange = (e) => {
    setUrl(e?.target?.value);
    if (error) {
      setError('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="space-y-4">
        <Input
          type="url"
          label="Enter your long URL"
          placeholder="https://example.com/very-long-url-that-needs-shortening"
          value={url}
          onChange={handleInputChange}
          error={error}
          required
          disabled={isLoading}
          className="text-lg"
        />
        
        <Button
          type="submit"
          variant="default"
          size="lg"
          fullWidth
          loading={isLoading}
          iconName="Link"
          iconPosition="left"
          disabled={!url?.trim() || isLoading}
        >
          {isLoading ? 'Shortening...' : 'Shorten URL'}
        </Button>
      </div>
    </form>
  );
};

export default URLInputForm;