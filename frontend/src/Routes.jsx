import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AdminDashboard from './pages/admin-dashboard';
import AdminLogin from './pages/admin-login';
import URLAnalyticsDetail from './pages/url-analytics-detail';
import URLRedirectHandler from './pages/url-redirect-handler';
import URLShorteningHomepage from './pages/url-shortening-homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/url-analytics-detail" element={<URLAnalyticsDetail />} />
        <Route path="/url-redirect-handler" element={<URLRedirectHandler />} />
        <Route path="/url-shortening-homepage" element={<URLShorteningHomepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
