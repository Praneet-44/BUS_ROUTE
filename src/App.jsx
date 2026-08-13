import React from 'react';
import { useTransit } from './context/TransitContext';
import { PortalHeader } from './components/common/PortalHeader';
import { Sidebar } from './components/common/Sidebar';
import { LandingPage } from './pages/LandingPage';
import { PassengerHome } from './components/passenger/PassengerHome';
import { ReportForm } from './components/passenger/ReportForm';
import { TrackIncident } from './components/passenger/TrackIncident';
import { ConductorDashboard } from './components/conductor/ConductorDashboard';
import { OfficerDashboard } from './components/officer/OfficerDashboard';
import { LiveMapPage } from './components/fleet/LiveMapPage';
import { FleetManagement } from './components/fleet/FleetManagement';
import { RouteManagement } from './components/fleet/RouteManagement';
import { AnalyticsDashboard } from './components/analytics/AnalyticsDashboard';
import { AdminPanel } from './components/admin/AdminPanel';

export function App() {
  const { userRole, currentView } = useTransit();

  // Render view content based on selected role & view
  const renderMainContent = () => {
    if (userRole === 'LANDING') {
      return <LandingPage />;
    }

    if (userRole === 'PASSENGER') {
      if (currentView === 'report') return <ReportForm />;
      if (currentView === 'track') return <TrackIncident />;
      return <PassengerHome />;
    }

    if (userRole === 'CONDUCTOR') {
      return <ConductorDashboard />;
    }

    // Transport Officer / Staff Role Views
    switch (currentView) {
      case 'dashboard':
        return <OfficerDashboard />;
      case 'report':
        return <ReportForm />;
      case 'track':
        return <TrackIncident />;
      case 'live-map':
        return <LiveMapPage />;
      case 'fleet':
        return <FleetManagement />;
      case 'routes':
        return <RouteManagement />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <OfficerDashboard />;
    }
  };

  const showSidebar = userRole === 'OFFICER' || (userRole === 'ADMIN' && currentView !== 'report' && currentView !== 'track');

  return (
    <div className="min-h-screen bg-[#f8f8f8] text-[#292928] flex flex-col font-sans selection:bg-[#c3f832] selection:text-[#292928]">
      {/* Role-Specific Portal Header */}
      {userRole !== 'LANDING' && <PortalHeader />}

      <div className="flex-1 flex w-full">
        {showSidebar && <Sidebar />}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full overflow-x-hidden">
          {renderMainContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
