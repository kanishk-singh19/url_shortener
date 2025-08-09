import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import PublicHeader from '../../components/ui/PublicHeader';
import URLInputForm from './components/URLInputForm';
import URLResult from './components/URLResult';
import HeroSection from './components/HeroSection';
import TrustSignals from './components/TrustSignals';

const URLShorteningHomepage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  // Mock URL shortening data
  const mockShortenedUrls = [
    { id: 'abc123', originalUrl: '', shortCode: 'abc123' },
    { id: 'def456', originalUrl: '', shortCode: 'def456' },
    { id: 'ghi789', originalUrl: '', shortCode: 'ghi789' },
    { id: 'jkl012', originalUrl: '', shortCode: 'jkl012' },
    { id: 'mno345', originalUrl: '', shortCode: 'mno345' }
  ];

  const generateShortCode = () => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += characters?.charAt(Math.floor(Math.random() * characters?.length));
    }
    return result;
  };

  const handleURLSubmit = async (url) => {
    setIsLoading(true);
    setError('');

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock URL validation - reject certain patterns for demo
      if (url?.includes('malicious') || url?.includes('spam')) {
        throw new Error('This URL appears to be malicious or spam');
      }

      // Generate mock shortened URL
      const shortCode = generateShortCode();
      const shortUrl = `${window.location?.origin}/s/${shortCode}`;

      // Mock successful response
      const mockResult = {
        originalUrl: url,
        shortUrl: shortUrl,
        shortCode: shortCode,
        createdAt: new Date()?.toISOString(),
        clicks: 0
      };

      setResult(mockResult);
    } catch (err) {
      setError(err?.message || 'Failed to shorten URL. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError('');
  };

  return (
    <>
      <Helmet>
        <title>LinkShort - Free URL Shortener | Create Short Links Instantly</title>
        <meta 
          name="description" 
          content="Shorten long URLs instantly with LinkShort. Create clean, shareable links perfect for social media, emails, and marketing campaigns. Free, fast, and secure." 
        />
        <meta name="keywords" content="URL shortener, short links, link shortening, free URL shortener, social media links" />
        <meta property="og:title" content="LinkShort - Free URL Shortener" />
        <meta property="og:description" content="Transform long URLs into short, shareable links instantly. Perfect for social media and professional use." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={`${window.location?.origin}/url-shortening-homepage`} />
      </Helmet>
      <div className="min-h-screen bg-background">
        <PublicHeader />
        
        <main className="pt-16">
          <div className="container mx-auto px-6 py-12">
            <HeroSection />

            {/* Main Content Area */}
            <div className="max-w-4xl mx-auto">
              {!result ? (
                <>
                  <URLInputForm 
                    onSubmit={handleURLSubmit} 
                    isLoading={isLoading}
                  />
                  
                  {error && (
                    <div className="mt-6 p-4 bg-error/10 border border-error/20 rounded-lg text-center">
                      <p className="text-error font-medium">{error}</p>
                    </div>
                  )}
                </>
              ) : (
                <URLResult
                  originalUrl={result?.originalUrl}
                  shortUrl={result?.shortUrl}
                  onReset={handleReset}
                />
              )}
            </div>

            <TrustSignals />

            {/* Additional Information */}
            <div className="max-w-3xl mx-auto mt-16 text-center">
              <div className="bg-surface border border-border rounded-lg p-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  How It Works
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                  <div className="space-y-2">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto font-semibold">
                      1
                    </div>
                    <p className="font-medium text-foreground">Paste Your URL</p>
                    <p className="text-muted-foreground">Enter any long URL you want to shorten</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto font-semibold">
                      2
                    </div>
                    <p className="font-medium text-foreground">Get Short Link</p>
                    <p className="text-muted-foreground">Receive your shortened URL instantly</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto font-semibold">
                      3
                    </div>
                    <p className="font-medium text-foreground">Share Anywhere</p>
                    <p className="text-muted-foreground">Use your short link on any platform</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-surface border-t border-border mt-20">
          <div className="container mx-auto px-6 py-8">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} LinkShort. All rights reserved. | 
                <span className="ml-1">Secure URL shortening service</span>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default URLShorteningHomepage;