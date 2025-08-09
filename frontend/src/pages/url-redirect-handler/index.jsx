import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import RedirectLoader from './components/RedirectLoader';
import ErrorDisplay from './components/ErrorDisplay';
import RedirectSuccess from './components/RedirectSuccess';

const URLRedirectHandler = () => {
  const { shortCode } = useParams();
  const navigate = useNavigate();
  const [redirectState, setRedirectState] = useState('loading'); // loading, success, error
  const [errorType, setErrorType] = useState('not_found');
  const [originalUrl, setOriginalUrl] = useState('');
  const [analytics, setAnalytics] = useState(null);

  // Mock database of shortened URLs
  const mockUrlDatabase = [
    {
      shortCode: 'abc123',
      originalUrl: 'https://www.example.com/very-long-url-that-needs-shortening',
      createdAt: '2025-01-15T10:30:00Z',
      clicks: 156,
      isActive: true
    },
    {
      shortCode: 'xyz789',
      originalUrl: 'https://github.com/facebook/react',
      createdAt: '2025-01-20T14:22:00Z',
      clicks: 89,
      isActive: true
    },
    {
      shortCode: 'def456',
      originalUrl: 'https://tailwindcss.com/docs/installation',
      createdAt: '2025-01-18T09:15:00Z',
      clicks: 234,
      isActive: true
    },
    {
      shortCode: 'expired1',
      originalUrl: 'https://www.expired-site.com',
      createdAt: '2024-06-15T10:30:00Z',
      clicks: 45,
      isActive: false
    }
  ];

  useEffect(() => {
    const handleRedirect = async () => {
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Check if shortCode exists in URL params
        if (!shortCode) {
          setErrorType('invalid');
          setRedirectState('error');
          return;
        }

        // Find URL in mock database
        const urlRecord = mockUrlDatabase?.find(record => record?.shortCode === shortCode);

        if (!urlRecord) {
          setErrorType('not_found');
          setRedirectState('error');
          return;
        }

        if (!urlRecord?.isActive) {
          setErrorType('expired');
          setRedirectState('error');
          return;
        }

        // Update analytics (simulate click tracking)
        const analyticsData = {
          shortCode: shortCode,
          originalUrl: urlRecord?.originalUrl,
          timestamp: new Date()?.toISOString(),
          userAgent: navigator.userAgent,
          referrer: document.referrer || 'direct',
          clicks: urlRecord?.clicks + 1
        };

        setOriginalUrl(urlRecord?.originalUrl);
        setAnalytics(analyticsData);
        setRedirectState('success');

        // Simulate analytics tracking
        console.log('Analytics tracked:', analyticsData);

        // Redirect after showing success state briefly
        setTimeout(() => {
          window.location.href = urlRecord?.originalUrl;
        }, 2000);

      } catch (error) {
        console.error('Redirect error:', error);
        setErrorType('invalid');
        setRedirectState('error');
      }
    };

    handleRedirect();
  }, [shortCode]);

  // Handle case where no shortCode is provided in URL
  useEffect(() => {
    if (!shortCode) {
      navigate('/url-shortening-homepage');
    }
  }, [shortCode, navigate]);

  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <div className="flex items-center justify-center min-h-screen px-4 py-8">
        <div className="w-full max-w-2xl">
          {redirectState === 'loading' && (
            <RedirectLoader 
              shortCode={shortCode} 
              isLoading={true}
            />
          )}
          
          {redirectState === 'success' && (
            <RedirectSuccess 
              originalUrl={originalUrl}
              shortCode={shortCode}
            />
          )}
          
          {redirectState === 'error' && (
            <ErrorDisplay 
              shortCode={shortCode}
              errorType={errorType}
            />
          )}
        </div>
      </div>
      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
            <p className="text-xs text-muted-foreground">
              © {new Date()?.getFullYear()} LinkShort. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <span>Secure redirect service</span>
              <span>•</span>
              <span>Privacy protected</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default URLRedirectHandler;