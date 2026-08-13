import React from 'react';
import { useTransit } from '../../context/TransitContext';
import { 
  LayoutDashboard, 
  Map, 
  AlertTriangle, 
  Bus, 
  Route, 
  BarChart3, 
  Settings, 
  PlusCircle, 
  Sparkles,
  Package
} from 'lucide-react';

export const Sidebar = () => {
  const { currentView, setCurrentView, incidents, buses } = useTransit();

  const activeIncidents = incidents.filter(i => i.status === 'VERIFIED' || i.status === 'WAITING_FOR_VERIFICATION');
  const availableBuses = buses.filter(b => b.status === 'AVAILABLE');

  const navItems = [
    { id: 'dashboard', label: 'Control Center', icon: LayoutDashboard, badge: null },
    { id: 'live-map', label: 'Live Map', icon: Map, badge: null },
    { id: 'incidents', label: 'Incidents Queue', icon: AlertTriangle, badge: activeIncidents.length > 0 ? activeIncidents.length : null, badgeColor: 'bg-red-500 text-white' },
    { id: 'fleet', label: 'Bus Fleet', icon: Bus, badge: `${availableBuses.length} Spare`, badgeColor: 'bg-[#c3f832] text-[#292928] font-black' },
    { id: 'routes', label: 'Routes & Stops', icon: Route, badge: null },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, badge: null },
    { id: 'admin', label: 'System Admin', icon: Settings, badge: null }
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between shrink-0 hidden md:flex min-h-[calc(100vh-4rem)] p-4 shadow-sm">
      
      {/* Navigation Header & Links */}
      <div className="space-y-6">
        
        {/* Control Center Officer Badge Card */}
        <div className="p-3.5 rounded-2xl bg-[#f8f8f8] border border-slate-200 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#292928] text-[#c3f832] flex items-center justify-center font-black text-sm shadow-md">
            TN
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-black text-[#292928] truncate">Control Operations</p>
            <p className="text-[11px] text-slate-500 font-medium truncate">Coimbatore TNSTC</p>
          </div>
        </div>

        {/* Main Nav Links */}
        <div className="space-y-1">
          <p className="px-3 text-[11px] font-extrabold text-slate-400 uppercase tracking-widest mb-2">
            Operations Panel
          </p>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#292928] text-white shadow-lg shadow-black/10 font-extrabold'
                    : 'text-slate-600 hover:text-[#292928] hover:bg-[#f8f8f8]'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#c3f832]' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] ${item.badgeColor || 'bg-[#292928] text-white'}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

      </div>

      {/* Quick Passenger Action Promo Box */}
      <div className="pt-4 border-t border-slate-200">
        <div className="p-4 rounded-2xl bg-[#f8f8f8] border border-slate-200 space-y-2.5">
          <div className="flex items-center space-x-2 text-[#292928] font-extrabold text-xs">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Passenger Portal</span>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Test overcrowding reporting & timeline tracking flow.
          </p>
          <button
            onClick={() => setCurrentView('report')}
            className="w-full py-2.5 px-3 rounded-xl bg-[#292928] hover:bg-black text-[#c3f832] font-black text-xs transition-colors flex items-center justify-center space-x-1.5 shadow-md"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Report Crowd</span>
          </button>
        </div>
      </div>

    </aside>
  );
};
