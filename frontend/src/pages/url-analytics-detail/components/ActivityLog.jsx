import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityLog = ({ activities, totalCount }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp)?.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getBrowserIcon = (userAgent) => {
    if (userAgent?.includes('Chrome')) return 'Chrome';
    if (userAgent?.includes('Firefox')) return 'Firefox';
    if (userAgent?.includes('Safari')) return 'Safari';
    if (userAgent?.includes('Edge')) return 'Edge';
    return 'Globe';
  };

  const getDeviceType = (userAgent) => {
    if (userAgent?.includes('Mobile')) return 'Mobile';
    if (userAgent?.includes('Tablet')) return 'Tablet';
    return 'Desktop';
  };

  const getReferrerDisplay = (referrer) => {
    if (!referrer || referrer === 'direct') return 'Direct';
    try {
      const url = new URL(referrer);
      return url?.hostname?.replace('www.', '');
    } catch {
      return 'Unknown';
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="bg-surface rounded-lg border border-border overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
          <div className="text-sm text-muted-foreground">
            {totalCount?.toLocaleString()} total clicks
          </div>
        </div>
      </div>
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Timestamp
              </th>
              <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Location
              </th>
              <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Device
              </th>
              <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Browser
              </th>
              <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Referrer
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {activities?.map((activity, index) => (
              <tr key={index} className="hover:bg-muted/50 transition-micro">
                <td className="py-4 px-6 text-sm text-foreground">
                  {formatTimestamp(activity?.timestamp)}
                </td>
                <td className="py-4 px-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Icon name="MapPin" size={14} />
                    {activity?.location}
                  </div>
                </td>
                <td className="py-4 px-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Icon name={getDeviceType(activity?.userAgent) === 'Mobile' ? 'Smartphone' : 'Monitor'} size={14} />
                    {getDeviceType(activity?.userAgent)}
                  </div>
                </td>
                <td className="py-4 px-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Icon name={getBrowserIcon(activity?.userAgent)} size={14} />
                    {getBrowserIcon(activity?.userAgent)}
                  </div>
                </td>
                <td className="py-4 px-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Icon name="ExternalLink" size={14} />
                    {getReferrerDisplay(activity?.referrer)}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Card View */}
      <div className="md:hidden divide-y divide-border">
        {activities?.map((activity, index) => (
          <div key={index} className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">
                {formatTimestamp(activity?.timestamp)}
              </span>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Icon name="MapPin" size={12} />
                {activity?.location}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Icon name={getDeviceType(activity?.userAgent) === 'Mobile' ? 'Smartphone' : 'Monitor'} size={12} />
                {getDeviceType(activity?.userAgent)}
              </div>
              <div className="flex items-center gap-1">
                <Icon name={getBrowserIcon(activity?.userAgent)} size={12} />
                {getBrowserIcon(activity?.userAgent)}
              </div>
              <div className="flex items-center gap-1 col-span-2">
                <Icon name="ExternalLink" size={12} />
                From: {getReferrerDisplay(activity?.referrer)}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                iconName="ChevronLeft"
                iconSize={16}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                iconName="ChevronRight"
                iconPosition="right"
                iconSize={16}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActivityLog;