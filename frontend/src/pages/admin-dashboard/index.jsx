import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminNavigation from '../../components/ui/AdminNavigation';
import AuthenticationGuard from '../../components/ui/AuthenticationGuard';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import MetricsCard from './components/MetricsCard';
import URLTable from './components/URLTable';
import QuickActions from './components/QuickActions';
import RecentActivity from './components/RecentActivity';
import AnalyticsChart from './components/AnalyticsChart';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for URLs
  const [urls] = useState([
    {
      id: 1,
      originalUrl: "https://www.example.com/very-long-url-that-needs-shortening-for-better-sharing",
      shortCode: "abc123",
      clicks: 1247,
      createdAt: "2025-01-05T10:30:00Z"
    },
    {
      id: 2,
      originalUrl: "https://docs.google.com/document/d/1234567890abcdef/edit?usp=sharing",
      shortCode: "doc456",
      clicks: 892,
      createdAt: "2025-01-04T14:22:00Z"
    },
    {
      id: 3,
      originalUrl: "https://github.com/user/repository/blob/main/README.md",
      shortCode: "git789",
      clicks: 2156,
      createdAt: "2025-01-03T09:15:00Z"
    },
    {
      id: 4,
      originalUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ&feature=youtu.be",
      shortCode: "yt101",
      clicks: 3421,
      createdAt: "2025-01-02T16:45:00Z"
    },
    {
      id: 5,
      originalUrl: "https://stackoverflow.com/questions/12345678/how-to-implement-url-shortening",
      shortCode: "so202",
      clicks: 567,
      createdAt: "2025-01-01T11:30:00Z"
    },
    {
      id: 6,
      originalUrl: "https://medium.com/@author/building-a-url-shortener-with-react-and-nodejs",
      shortCode: "med303",
      clicks: 1834,
      createdAt: "2024-12-31T13:20:00Z"
    },
    {
      id: 7,
      originalUrl: "https://www.linkedin.com/in/johndoe/recent-activity/all/",
      shortCode: "li404",
      clicks: 234,
      createdAt: "2024-12-30T08:45:00Z"
    },
    {
      id: 8,
      originalUrl: "https://twitter.com/user/status/1234567890123456789",
      shortCode: "tw505",
      clicks: 789,
      createdAt: "2024-12-29T19:10:00Z"
    }
  ]);

  // Mock analytics data
  const [analyticsData] = useState([
    { date: "2025-01-02", clicks: 145 },
    { date: "2025-01-03", clicks: 189 },
    { date: "2025-01-04", clicks: 234 },
    { date: "2025-01-05", clicks: 198 },
    { date: "2025-01-06", clicks: 267 },
    { date: "2025-01-07", clicks: 312 },
    { date: "2025-01-08", clicks: 289 },
    { date: "2025-01-09", clicks: 356 }
  ]);

  // Mock recent activities
  const [recentActivities] = useState([
    {
      id: 1,
      type: 'create',
      description: 'New URL created',
      url: 'https://www.example.com/very-long-url',
      shortCode: 'abc123',
      timestamp: new Date(Date.now() - 300000) // 5 minutes ago
    },
    {
      id: 2,
      type: 'click',
      description: 'URL clicked 50 times',
      shortCode: 'doc456',
      timestamp: new Date(Date.now() - 900000) // 15 minutes ago
    },
    {
      id: 3,
      type: 'create',
      description: 'New URL created',
      url: 'https://github.com/user/repository',
      shortCode: 'git789',
      timestamp: new Date(Date.now() - 1800000) // 30 minutes ago
    },
    {
      id: 4,
      type: 'click',
      description: 'URL clicked 25 times',
      shortCode: 'yt101',
      timestamp: new Date(Date.now() - 3600000) // 1 hour ago
    },
    {
      id: 5,
      type: 'delete',
      description: 'URL deleted',
      shortCode: 'old123',
      timestamp: new Date(Date.now() - 7200000) // 2 hours ago
    }
  ]);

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

  const handleDeleteUrl = (urlId) => {
    console.log('Deleting URL:', urlId);
    // In a real app, this would make an API call
  };

  const handleViewAnalytics = (urlId) => {
    navigate('/url-analytics-detail', { state: { urlId } });
  };

  const handleCreateUrl = async (urlData) => {
    console.log('Creating URL:', urlData);
    // In a real app, this would make an API call
    return Promise.resolve();
  };

  const handleExportData = () => {
    console.log('Exporting data...');
    // In a real app, this would generate and download a CSV/Excel file
  };

  // Calculate metrics
  const totalUrls = urls?.length;
  const totalClicks = urls?.reduce((sum, url) => sum + url?.clicks, 0);
  const topPerformer = urls?.reduce((max, url) => url?.clicks > max?.clicks ? url : max, urls?.[0]);
  const recentUrlsCount = urls?.filter(url => {
    const createdDate = new Date(url.createdAt);
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    return createdDate > weekAgo;
  })?.length;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex items-center space-x-2 text-muted-foreground">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span>Loading dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <AuthenticationGuard>
      <div className="min-h-screen bg-background">
        <AdminNavigation onLogout={handleLogout} />
        
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <BreadcrumbTrail />
            
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-semibold text-foreground mb-2">Dashboard</h1>
              <p className="text-muted-foreground">
                Monitor your URL shortening activity and performance metrics
              </p>
            </div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <MetricsCard
                title="Total URLs"
                value={totalUrls?.toLocaleString()}
                change="+12%"
                changeType="positive"
                icon="Link"
                color="primary"
              />
              
              <MetricsCard
                title="Total Clicks"
                value={totalClicks?.toLocaleString()}
                change="+8.2%"
                changeType="positive"
                icon="MousePointer"
                color="success"
              />
              
              <MetricsCard
                title="Top Performer"
                value={`${topPerformer?.clicks?.toLocaleString()} clicks`}
                change="+15%"
                changeType="positive"
                icon="TrendingUp"
                color="warning"
              />
              
              <MetricsCard
                title="This Week"
                value={`${recentUrlsCount} new URLs`}
                change="+5"
                changeType="positive"
                icon="Calendar"
                color="error"
              />
            </div>

            {/* Analytics Chart */}
            <div className="mb-8">
              <AnalyticsChart
                data={analyticsData}
                type="line"
                title="Click Analytics (Last 7 Days)"
                height={300}
              />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* URL Table - Takes up 3 columns */}
              <div className="lg:col-span-3">
                <URLTable
                  urls={urls}
                  onDelete={handleDeleteUrl}
                  onViewAnalytics={handleViewAnalytics}
                />
              </div>

              {/* Sidebar - Takes up 1 column */}
              <div className="space-y-6">
                <QuickActions
                  onCreateUrl={handleCreateUrl}
                  onExportData={handleExportData}
                />
                
                <RecentActivity activities={recentActivities} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </AuthenticationGuard>
  );
};

export default AdminDashboard;