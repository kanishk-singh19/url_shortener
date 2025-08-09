import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const BreadcrumbTrail = ({ customItems = [] }) => {
  const location = useLocation();

  // Default breadcrumb mapping for routes
  const routeMap = {
    '/admin-dashboard': { label: 'Dashboard', icon: 'BarChart3' },
    '/url-analytics-detail': { label: 'Analytics', icon: 'TrendingUp' },
    '/admin-login': { label: 'Login', icon: 'LogIn' }
  };

  // Generate breadcrumb items
  const generateBreadcrumbs = () => {
    const pathSegments = location?.pathname?.split('/')?.filter(Boolean);
    const breadcrumbs = [];

    // Always start with Dashboard for admin routes
    if (location?.pathname?.startsWith('/admin') && location?.pathname !== '/admin-login') {
      breadcrumbs?.push({
        label: 'Dashboard',
        path: '/admin-dashboard',
        icon: 'BarChart3'
      });
    }

    // Add current route if it's different from dashboard
    if (location?.pathname !== '/admin-dashboard' && routeMap?.[location?.pathname]) {
      const currentRoute = routeMap?.[location?.pathname];
      breadcrumbs?.push({
        label: currentRoute?.label,
        path: location?.pathname,
        icon: currentRoute?.icon,
        isActive: true
      });
    }

    // Add any custom items (for dynamic content like specific URL analytics)
    if (customItems?.length > 0) {
      breadcrumbs?.push(...customItems);
    }

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  // Don't render if only one item or on login page
  if (breadcrumbs?.length <= 1 || location?.pathname === '/admin-login') {
    return null;
  }

  return (
    <nav className="flex items-center space-x-1 text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-1">
        {breadcrumbs?.map((item, index) => (
          <li key={item?.path || index} className="flex items-center">
            {index > 0 && (
              <Icon 
                name="ChevronRight" 
                size={14} 
                className="mx-2 text-border" 
              />
            )}
            
            {item?.isActive || index === breadcrumbs?.length - 1 ? (
              <span className="flex items-center space-x-1 text-foreground font-medium">
                <Icon name={item?.icon} size={14} />
                <span>{item?.label}</span>
              </span>
            ) : (
              <Link
                to={item?.path}
                className="flex items-center space-x-1 hover:text-foreground transition-micro"
              >
                <Icon name={item?.icon} size={14} />
                <span>{item?.label}</span>
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default BreadcrumbTrail;