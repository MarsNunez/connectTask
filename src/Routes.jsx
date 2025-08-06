import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
// Add your imports here
import UserRegistrationLogin from "pages/user-registration-login";
import ServiceListingCreation from "pages/service-listing-creation";
import ServiceDiscoveryDashboard from "pages/service-discovery-dashboard";
import ServiceSearchBrowse from "pages/service-search-browse";
import ServiceProviderProfile from "pages/service-provider-profile";
import NotFound from "pages/NotFound";

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your routes here */}
        <Route path="/" element={<ServiceDiscoveryDashboard />} />
        <Route path="/user-registration-login" element={<UserRegistrationLogin />} />
        <Route path="/service-listing-creation" element={<ServiceListingCreation />} />
        <Route path="/service-discovery-dashboard" element={<ServiceDiscoveryDashboard />} />
        <Route path="/service-search-browse" element={<ServiceSearchBrowse />} />
        <Route path="/service-provider-profile" element={<ServiceProviderProfile />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;