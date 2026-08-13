import React from 'react';
import { useTransit } from '../../context/TransitContext';
import { 
  Bus, 
  ShieldAlert, 
  UserCheck, 
  Shield, 
  Bell, 
  RefreshCw, 
  Radio, 
  MapPin, 
  ChevronRight, 
  Sparkles,
  AlertCircle
} from 'lucide-react';

export const Navbar = () => {
  const { 
    userRole, 
    setUserRole, 
    setCurrentView, 
    incidents, 
    buses, 
    resetPrototypeData,
    toastNotification 
  } = useTransit();

  const activeIncidentsCount = incidents.filter(i => i.status === 'VERIFIED' || i.status === 'WAITING_FOR_VERIFICATION').length;
  const verifiedCount = incidents.filter(i => i.status === 'VERIFIED').length;
  const availableBusesCount = buses.filter(b => b.status === 'AVAILABLE').length;

  return (
    <header className="sticky top-0 z-50 bg-[#0F172A]/95 backdrop-blur border-b border-slate-800 text-slate-100">
      {/* Top Banner with Quick Role Selector & Live Status */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand & System Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setUserRole('LANDING')}>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 p-0.5 shadow-lg shadow-emerald-900/30 flex items-center justify-center">
              <div className="h-full w-full bg-[#0F172A] rounded-[10px] flex items-center justify-center">
                <Bus className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold tracking-tight text-white text-base sm:text-lg">
                  Coimbatore Transit
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1.5"></span>
                  LIVE CONTROL
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">Dynamic Overcrowding & Bus Deployment System</p>
            </div>
          </div>

          {/* Quick Role Switcher Pill Bar */}
          <div className="hidden md:flex items-center bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
            <span className="text-xs font-medium text-slate-400 px-2.5 flex items-center">
              <Radio className="w-3.5 h-3.5 mr-1 text-emerald-400 animate-pulse" />
              Role:
            </span>

            <button
              onClick={() => { setUserRole('PASSENGER'); setCurrentView('dashboard'); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center space-x-1.5 ${
                userRole === 'PASSENGER' 
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40 font-semibold' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Passenger</span>
            </button>

            <button
              onClick={() => { setUserRole('CONDUCTOR'); setCurrentView('dashboard'); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center space-x-1.5 ${
                userRole === 'CONDUCTOR' 
                  ? 'bg-amber-600 text-white shadow-md shadow-amber-900/40 font-semibold' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Conductor</span>
              {incidents.some(i => i.status === 'WAITING_FOR_VERIFICATION') && (
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
              )}
            </button>

            <button
              onClick={() => { setUserRole('OFFICER'); setCurrentView('dashboard'); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center space-x-1.5 ${
                userRole === 'OFFICER' 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-900/40 font-semibold' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Officer</span>
              {verifiedCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-red-500 text-white font-bold animate-pulse">
                  {verifiedCount}
                </span>
              )}
            </button>

            <button
              onClick={() => { setUserRole('ADMIN'); setCurrentView('admin'); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center space-x-1.5 ${
                userRole === 'ADMIN' 
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-900/40 font-semibold' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          </div>

          {/* Right Action Icons & Reset */}
          <div className="flex items-center space-x-3">
            
            {/* Live Alerts Count Badge */}
            <div className="relative cursor-pointer" onClick={() => { setUserRole('OFFICER'); setCurrentView('dashboard'); }}>
              <div className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 transition-colors border border-slate-700/60">
                <Bell className="w-4 h-4 text-slate-300" />
              </div>
              {activeIncidentsCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-lg">
                  {activeIncidentsCount}
                </span>
              )}
            </div>

            {/* Reset Prototype Data Button */}
            <button
              onClick={resetPrototypeData}
              title="Reset Sample Data"
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors border border-slate-700/60 flex items-center space-x-1 text-xs"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden xl:inline text-slate-400">Reset Demo</span>
            </button>

          </div>

        </div>
      </div>

      {/* Floating Toast Notification Bar */}
      {toastNotification && (
        <div className={`px-4 py-2 text-xs font-medium transition-all flex items-center justify-between border-t ${
          toastNotification.type === 'danger' ? 'bg-red-950/90 text-red-200 border-red-800/60' :
          toastNotification.type === 'warning' ? 'bg-amber-950/90 text-amber-200 border-amber-800/60' :
          toastNotification.type === 'success' ? 'bg-emerald-950/90 text-emerald-200 border-emerald-800/60' :
          'bg-blue-950/90 text-blue-200 border-blue-800/60'
        }`}>
          <div className="max-w-7xl mx-auto flex items-center space-x-2 w-full">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <div>
              <span className="font-bold mr-2">{toastNotification.title}:</span>
              <span>{toastNotification.message}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
