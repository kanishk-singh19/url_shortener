import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';

const PublicHeader = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-1000 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 pr-6">
          {/* Logo - starts at left edge */}
          <Link 
            to="/url-shortening-homepage" 
            className="flex items-center space-x-2 px-6 py-2 transition-micro hover:opacity-80"
          >
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Icon name="Link" size={20} color="white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-semibold text-foreground">
              LinkShort
            </span>
          </Link>

          {/* Admin Access */}
          <Link
            to="/admin-login"
            className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-micro rounded-md hover:bg-muted min-h-44"
          >
            <Icon name="Settings" size={16} />
            <span>Admin</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default PublicHeader;