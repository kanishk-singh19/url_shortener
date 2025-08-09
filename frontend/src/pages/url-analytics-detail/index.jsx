import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import AdminNavigation from '../../components/ui/AdminNavigation';
import AuthenticationGuard from '../../components/ui/AuthenticationGuard';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import AnalyticsHeader from './components/AnalyticsHeader';
import MetricsCards from './components/MetricsCards';
import ClickTrendsChart from './components/ClickTrendsChart';
import ReferrerChart from './components/ReferrerChart';
import ActivityLog from './components/ActivityLog';
import FilterControls from './components/FilterControls';

const URLAnalyticsDetail = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [timeRange, setTimeRange] = useState('30d');
  const [referrerFilter, setReferrerFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  // Mock URL data - in real app, this would come from API based on URL ID
  const urlData = {
    id: searchParams?.get('id') || 'abc123',
    shortUrl: 'https://linkshort.com/abc123',
    originalUrl: 'https://www.example.com/very-long-url-path/with-many-parameters?utm_source=newsletter&utm_medium=email&utm_campaign=summer2024',
    createdAt: '2024-07-15T10:30:00Z',
    totalClicks: 15847
  };

  // Mock metrics data
  const metricsData = {
    totalClicks: 15847,
    dailyAverage: 127,
    peakDay: {
      clicks: 342,
      date: 'Aug 5, 2024'
    },
    topReferrer: {
      source: 'twitter.com',
      percentage: 34
    }
  };

  // Mock click trends data
  const clickTrendsData = [
    { date: '2024-07-10', clicks: 45 },
    { date: '2024-07-11', clicks: 67 },
    { date: '2024-07-12', clicks: 89 },
    { date: '2024-07-13', clicks: 123 },
    { date: '2024-07-14', clicks: 156 },
    { date: '2024-07-15', clicks: 234 },
    { date: '2024-07-16', clicks: 198 },
    { date: '2024-07-17', clicks: 267 },
    { date: '2024-07-18', clicks: 189 },
    { date: '2024-07-19', clicks: 145 },
    { date: '2024-07-20', clicks: 178 },
    { date: '2024-07-21', clicks: 203 },
    { date: '2024-07-22', clicks: 234 },
    { date: '2024-07-23', clicks: 289 },
    { date: '2024-07-24', clicks: 312 },
    { date: '2024-07-25', clicks: 278 },
    { date: '2024-07-26', clicks: 245 },
    { date: '2024-07-27', clicks: 198 },
    { date: '2024-07-28', clicks: 167 },
    { date: '2024-07-29', clicks: 189 },
    { date: '2024-07-30', clicks: 223 },
    { date: '2024-07-31', clicks: 267 },
    { date: '2024-08-01', clicks: 298 },
    { date: '2024-08-02', clicks: 234 },
    { date: '2024-08-03', clicks: 189 },
    { date: '2024-08-04', clicks: 156 },
    { date: '2024-08-05', clicks: 342 },
    { date: '2024-08-06', clicks: 289 },
    { date: '2024-08-07', clicks: 234 },
    { date: '2024-08-08', clicks: 198 }
  ];

  // Mock referrer data
  const referrerData = [
    { name: 'Twitter', value: 5388, percentage: 34 },
    { name: 'Facebook', value: 3169, percentage: 20 },
    { name: 'Direct', value: 2377, percentage: 15 },
    { name: 'Google', value: 1901, percentage: 12 },
    { name: 'LinkedIn', value: 1585, percentage: 10 },
    { name: 'Email', value: 793, percentage: 5 },
    { name: 'Other', value: 634, percentage: 4 }
  ];

  // Mock activity log data
  const activityData = [
    {
      timestamp: '2024-08-09T09:45:23Z',
      location: 'New York, US',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/91.0.4472.124',
      referrer: 'https://twitter.com'
    },
    {
      timestamp: '2024-08-09T09:32:15Z',
      location: 'London, UK',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Safari/537.36',
      referrer: 'https://facebook.com'
    },
    {
      timestamp: '2024-08-09T09:18:47Z',
      location: 'Toronto, CA',
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_6 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148',
      referrer: 'direct'
    },
    {
      timestamp: '2024-08-09T08:56:32Z',
      location: 'Sydney, AU',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/91.0.4472.124',
      referrer: 'https://google.com'
    },
    {
      timestamp: '2024-08-09T08:43:19Z',
      location: 'Berlin, DE',
      userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Firefox/89.0',
      referrer: 'https://linkedin.com'
    },
    {
      timestamp: '2024-08-09T08:29:05Z',
      location: 'Tokyo, JP',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Safari/537.36',
      referrer: 'https://twitter.com'
    },
    {
      timestamp: '2024-08-09T08:15:41Z',
      location: 'Mumbai, IN',
      userAgent: 'Mozilla/5.0 (Android 11; Mobile; rv:68.0) Gecko/68.0 Firefox/88.0',
      referrer: 'direct'
    },
    {
      timestamp: '2024-08-09T07:58:27Z',
      location: 'São Paulo, BR',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/91.0.4472.124',
      referrer: 'https://facebook.com'
    },
    {
      timestamp: '2024-08-09T07:44:13Z',
      location: 'Paris, FR',
      userAgent: 'Mozilla/5.0 (iPad; CPU OS 14_6 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1',
      referrer: 'https://google.com'
    },
    {
      timestamp: '2024-08-09T07:31:58Z',
      location: 'Amsterdam, NL',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Safari/537.36',
      referrer: 'https://linkedin.com'
    }
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminTokenExpiry');
    navigate('/admin-login');
  };

  const handleEdit = () => {
    // In real app, this would open an edit modal or navigate to edit page
    console.log('Edit URL:', urlData?.id);
  };

  const handleDelete = () => {
    // In real app, this would show confirmation modal and delete the URL
    if (window.confirm('Are you sure you want to delete this URL? This action cannot be undone.')) {
      console.log('Delete URL:', urlData?.id);
      navigate('/admin-dashboard');
    }
  };

  const handleShare = () => {
    // In real app, this would generate a shareable report link
    console.log('Share analytics report for:', urlData?.id);
  };

  const handleExport = () => {
    // In real app, this would export analytics data as CSV/PDF
    console.log('Export analytics data for:', urlData?.id);
  };

  const breadcrumbItems = [
    {
      label: urlData?.shortUrl?.split('/')?.pop(),
      path: `/url-analytics-detail?id=${urlData?.id}`,
      icon: 'BarChart3',
      isActive: true
    }
  ];

  if (isLoading) {
    return (
      <AuthenticationGuard>
        <div className="min-h-screen bg-background">
          <AdminNavigation onLogout={handleLogout} />
          <main className="pt-16">
            <div className="max-w-7xl mx-auto px-6 py-8">
              <div className="flex items-center justify-center h-64">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  <span>Loading analytics data...</span>
                </div>
              </div>
            </div>
          </main>
        </div>
      </AuthenticationGuard>
    );
  }

  return (
    <AuthenticationGuard>
      <div className="min-h-screen bg-background">
        <AdminNavigation onLogout={handleLogout} />
        
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <BreadcrumbTrail customItems={breadcrumbItems} />
            
            <AnalyticsHeader
              urlData={urlData}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onShare={handleShare}
            />

            <MetricsCards metrics={metricsData} />

            <FilterControls
              timeRange={timeRange}
              onTimeRangeChange={setTimeRange}
              referrerFilter={referrerFilter}
              onReferrerFilterChange={setReferrerFilter}
              onExport={handleExport}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <ClickTrendsChart data={clickTrendsData} timeRange={timeRange} />
              <ReferrerChart data={referrerData} />
            </div>

            <ActivityLog 
              activities={activityData} 
              totalCount={metricsData?.totalClicks} 
            />
          </div>
        </main>
      </div>
    </AuthenticationGuard>
  );
};

export default URLAnalyticsDetail;