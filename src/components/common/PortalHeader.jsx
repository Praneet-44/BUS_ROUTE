import React from 'react';
import { useTransit } from '../../context/TransitContext';
import { 
  Bus, 
  UserCheck, 
  ShieldAlert, 
  Shield, 
  Settings, 
  LogOut, 
  Bell, 
  RefreshCw, 
  Radio, 
  PlusCircle, 
  Clock, 
  User,
  Pause,
  Play,
  Grid
} from 'lucide-react';

export const PortalHeader = () => {
  const { 
    userRole, 
    setUserRole, 
    currentUser, 
    logoutUser, 
    currentView, 
    setCurrentView, 
    incidents, 
    resetPrototypeData,
    isRealtimeSimActive,
    toggleRealtimeSim
  } = useTransit();

  const verifiedCount = incidents.filter(i => i.status === 'VERIFIED').length;
  const pendingCount = incidents.filter(i => i.status === 'WAITING_FOR_VERIFICATION').length;

  const renderSimTogglePill = () => (
    <button
      onClick={toggleRealtimeSim}
      title="Toggle V2 Real-Time GPS Bus Simulation"
      className={`px-3 py-1.5 rounded-full text-xs font-black transition-all border flex items-center space-x-1.5 ${
        isRealtimeSimActive 
          ? 'bg-[#c3f832] border-[#292928] text-[#292928] shadow-sm' 
          : 'bg-amber-100 border-amber-300 text-amber-900'
      }`}
    >
      <span className={`w-2 h-2 rounded-full ${isRealtimeSimActive ? 'bg-[#292928] animate-ping' : 'bg-amber-600'}`}></span>
      <span>{isRealtimeSimActive ? 'V2 GPS: LIVE' : 'V2 GPS: PAUSED'}</span>
    </button>
  );

  // PASSENGER PORTAL HEADER
  if (userRole === 'PASSENGER') {
    return (
      <header className="sticky top-0 z-50 bg-[#292928] border-b border-slate-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            <div 
              className="flex items-center space-x-3 cursor-pointer" 
              onClick={() => setCurrentView('dashboard')}
            >
              <div className="h-10 w-10 rounded-2xl bg-[#c3f832] text-[#292928] flex items-center justify-center font-black text-lg shadow-md">
                <UserCheck className="h-5 w-5" />
              </div>
              <div>
                <span className="font-black tracking-tight text-white text-base sm:text-lg">
                  Passenger Portal
                </span>
                <p className="text-[11px] text-[#c3f832] font-semibold">Coimbatore Dynamic Transit</p>
              </div>
            </div>

            {/* Nav Links */}
            <div className="hidden sm:flex items-center space-x-2 bg-[#1f1f1e] p-1 rounded-2xl border border-slate-700">
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                  currentView === 'dashboard' ? 'bg-[#c3f832] text-[#292928]' : 'text-slate-300 hover:text-white'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => setCurrentView('report')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center space-x-1 ${
                  currentView === 'report' ? 'bg-[#c3f832] text-[#292928]' : 'text-slate-300 hover:text-white'
                }`}
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Report Crowd</span>
              </button>
              <button
                onClick={() => setCurrentView('track')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center space-x-1 ${
                  currentView === 'track' ? 'bg-[#c3f832] text-[#292928]' : 'text-slate-300 hover:text-white'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Track Status</span>
              </button>
            </div>

            <div className="flex items-center space-x-3">
              {renderSimTogglePill()}

              <button
                onClick={logoutUser}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors flex items-center space-x-1.5 border border-slate-700"
              >
                <LogOut className="w-3.5 h-3.5 text-red-400" />
                <span>Sign Out</span>
              </button>
            </div>

          </div>
        </div>
      </header>
    );
  }

  // CONDUCTOR PORTAL HEADER
  if (userRole === 'CONDUCTOR') {
    return (
      <header className="sticky top-0 z-50 bg-[#292928] border-b border-amber-500/40 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-2xl bg-[#c3f832] text-[#292928] flex items-center justify-center font-black text-lg shadow-md">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-black text-white text-base">Conductor Terminal</span>
                  <span className="px-2.5 py-0.5 text-[10px] font-black bg-[#c3f832] text-[#292928] rounded-full">
                    {currentUser?.assignedBus || 'Bus 21B-07'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 font-medium">Signed in: {currentUser?.name || 'S. Murugan'}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {renderSimTogglePill()}

              <button
                onClick={logoutUser}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-colors flex items-center space-x-1.5"
              >
                <LogOut className="w-3.5 h-3.5 text-amber-400" />
                <span>Sign Out</span>
              </button>
            </div>

          </div>
        </div>
      </header>
    );
  }

  // OFFICER PORTAL HEADER
  if (userRole === 'OFFICER') {
    return (
      <header className="sticky top-0 z-50 bg-[#292928] border-b border-slate-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-2xl bg-[#c3f832] text-[#292928] flex items-center justify-center font-black text-lg shadow-md">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-black text-white text-base sm:text-lg">Officer Control Center</span>
                  <span className="px-2.5 py-0.5 text-[10px] font-black bg-[#c3f832] text-[#292928] rounded-full">
                    Globetrans Command
                  </span>
                </div>
                <p className="text-[11px] text-slate-300">Coimbatore TNSTC Division</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {renderSimTogglePill()}

              <button
                onClick={logoutUser}
                className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-all flex items-center space-x-1.5"
              >
                <LogOut className="w-3.5 h-3.5 text-[#c3f832]" />
                <span>Sign Out</span>
              </button>
            </div>

          </div>
        </div>
      </header>
    );
  }

  // ADMIN PORTAL HEADER
  if (userRole === 'ADMIN') {
    return (
      <header className="sticky top-0 z-50 bg-[#292928] border-b border-purple-500/40 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-2xl bg-[#c3f832] text-[#292928] flex items-center justify-center font-black text-lg shadow-md">
                <Settings className="h-5 w-5" />
              </div>
              <div>
                <span className="font-black text-white text-base sm:text-lg">System Admin Console</span>
                <p className="text-[11px] text-slate-300">Root Access: {currentUser?.name || 'Administrator'}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {renderSimTogglePill()}

              <button
                onClick={resetPrototypeData}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors flex items-center space-x-1"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#c3f832]" />
                <span>Reset Demo</span>
              </button>

              <button
                onClick={logoutUser}
                className="px-3.5 py-1.5 rounded-xl bg-[#c3f832] hover:bg-[#b2eb22] text-[#292928] text-xs font-black transition-all shadow-md flex items-center space-x-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>

          </div>
        </div>
      </header>
    );
  }

  return null;
};
