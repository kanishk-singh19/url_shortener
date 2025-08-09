import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const URLTable = ({ urls, onDelete, onViewAnalytics }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('createdAt');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUrls, setSelectedUrls] = useState([]);
  const itemsPerPage = 10;

  // Filter URLs based on search term
  const filteredUrls = urls?.filter(url => 
    url?.originalUrl?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    url?.shortCode?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  // Sort URLs
  const sortedUrls = [...filteredUrls]?.sort((a, b) => {
    let aValue = a?.[sortField];
    let bValue = b?.[sortField];
    
    if (sortField === 'createdAt') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }
    
    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1;
    }
    return aValue < bValue ? 1 : -1;
  });

  // Paginate URLs
  const totalPages = Math.ceil(sortedUrls?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUrls = sortedUrls?.slice(startIndex, startIndex + itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedUrls(paginatedUrls?.map(url => url?.id));
    } else {
      setSelectedUrls([]);
    }
  };

  const handleSelectUrl = (urlId, checked) => {
    if (checked) {
      setSelectedUrls([...selectedUrls, urlId]);
    } else {
      setSelectedUrls(selectedUrls?.filter(id => id !== urlId));
    }
  };

  const handleBulkDelete = () => {
    selectedUrls?.forEach(urlId => onDelete(urlId));
    setSelectedUrls([]);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard?.writeText(text);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const truncateUrl = (url, maxLength = 50) => {
    return url?.length > maxLength ? `${url?.substring(0, maxLength)}...` : url;
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle">
      {/* Header with search and bulk actions */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-lg font-semibold text-foreground">All URLs</h2>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              type="search"
              placeholder="Search URLs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-full sm:w-64"
            />
            
            {selectedUrls?.length > 0 && (
              <Button
                variant="destructive"
                size="sm"
                onClick={handleBulkDelete}
                iconName="Trash2"
                iconPosition="left"
                iconSize={16}
              >
                Delete ({selectedUrls?.length})
              </Button>
            )}
          </div>
        </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="text-left p-4 w-12">
                <input
                  type="checkbox"
                  checked={selectedUrls?.length === paginatedUrls?.length && paginatedUrls?.length > 0}
                  onChange={(e) => handleSelectAll(e?.target?.checked)}
                  className="rounded border-border"
                />
              </th>
              
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('originalUrl')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-micro"
                >
                  <span>Original URL</span>
                  <Icon 
                    name={sortField === 'originalUrl' ? (sortDirection === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'} 
                    size={14} 
                  />
                </button>
              </th>
              
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('shortCode')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-micro"
                >
                  <span>Short Code</span>
                  <Icon 
                    name={sortField === 'shortCode' ? (sortDirection === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'} 
                    size={14} 
                  />
                </button>
              </th>
              
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('clicks')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-micro"
                >
                  <span>Clicks</span>
                  <Icon 
                    name={sortField === 'clicks' ? (sortDirection === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'} 
                    size={14} 
                  />
                </button>
              </th>
              
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('createdAt')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-micro"
                >
                  <span>Created</span>
                  <Icon 
                    name={sortField === 'createdAt' ? (sortDirection === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'} 
                    size={14} 
                  />
                </button>
              </th>
              
              <th className="text-right p-4 w-32">Actions</th>
            </tr>
          </thead>
          
          <tbody>
            {paginatedUrls?.map((url) => (
              <tr key={url?.id} className="border-b border-border hover:bg-muted/50 transition-micro">
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={selectedUrls?.includes(url?.id)}
                    onChange={(e) => handleSelectUrl(url?.id, e?.target?.checked)}
                    className="rounded border-border"
                  />
                </td>
                
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-foreground" title={url?.originalUrl}>
                      {truncateUrl(url?.originalUrl)}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => copyToClipboard(url?.originalUrl)}
                      iconName="Copy"
                      iconSize={14}
                      className="opacity-0 group-hover:opacity-100 transition-micro"
                    />
                  </div>
                </td>
                
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <code className="text-sm bg-muted px-2 py-1 rounded text-primary font-mono">
                      {url?.shortCode}
                    </code>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => copyToClipboard(`https://short.ly/${url?.shortCode}`)}
                      iconName="Copy"
                      iconSize={14}
                    />
                  </div>
                </td>
                
                <td className="p-4">
                  <span className="text-sm font-medium text-foreground">{url?.clicks?.toLocaleString()}</span>
                </td>
                
                <td className="p-4">
                  <span className="text-sm text-muted-foreground">{formatDate(url?.createdAt)}</span>
                </td>
                
                <td className="p-4">
                  <div className="flex items-center justify-end space-x-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onViewAnalytics(url?.id)}
                      iconName="BarChart3"
                      iconSize={16}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(url?.id)}
                      iconName="Trash2"
                      iconSize={16}
                      className="text-error hover:text-error"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-border flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, sortedUrls?.length)} of {sortedUrls?.length} results
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              iconName="ChevronLeft"
              iconSize={16}
            >
              Previous
            </Button>
            
            <span className="text-sm text-foreground px-3">
              Page {currentPage} of {totalPages}
            </span>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              iconName="ChevronRight"
              iconSize={16}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default URLTable;