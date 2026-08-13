import React, { useState } from 'react';
import { useTransit } from '../context/TransitContext';
import { PortalLoginModal } from '../components/auth/PortalLoginModal';
import { 
  UserCheck, 
  ShieldAlert, 
  Shield, 
  Settings, 
  ArrowRight, 
  Bus, 
  CheckCircle2, 
  AlertTriangle,
  Activity,
  Lock,
  Zap
} from 'lucide-react';

export const LandingPage = () => {
  const { incidents, buses } = useTransit();
  const [selectedTargetRole, setSelectedTargetRole] = useState(null);

  const activeIncidents = incidents.filter(i => i.status !== 'RESOLVED' && i.status !== 'REJECTED');
  const availableBuses = buses.filter(b => b.status === 'AVAILABLE');

  const handleOpenPortalLogin = (role) => {
    setSelectedTargetRole(role);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-10 font-sans text-[#292928]">
      
      {/* Top Banner & Title */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-black bg-[#c3f832] text-[#292928] border border-[#292928]/20 shadow-sm">
          <Zap className="w-4 h-4 text-[#292928]" />
          <span>Coimbatore City Transit • Real-Time V2 System</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-[#292928] tracking-tight leading-tight">
          Real-Time Bus Deployment System V2
        </h1>

        <p className="text-base sm:text-lg text-slate-600 font-medium">
          Live GPS bus movement, dynamic crowd detection, and real-time emergency dispatch for Coimbatore public transport.
        </p>
      </div>

      {/* V2 Live Telemetry Activity Bar */}
      <div className="bg-white rounded-[28px] p-5 border border-slate-200 flex flex-wrap items-center justify-around gap-4 text-xs font-extrabold text-[#292928] shadow-md">
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 rounded-full bg-[#c3f832] border border-[#292928] animate-ping"></span>
          <span>V2 GPS Engine: <strong className="text-emerald-700 font-black">ACTIVE & MOVING</strong></span>
        </div>
        <div className="flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          <span>Active Overcrowding Incidents: <strong className="text-red-600 font-black">{activeIncidents.length}</strong></span>
        </div>
        <div className="flex items-center space-x-2">
          <Bus className="w-4 h-4 text-[#292928]" />
          <span>Available Spare Buses in Depots: <strong className="text-emerald-700 font-black">{availableBuses.length}</strong></span>
        </div>
      </div>

      {/* MULTIPLE DEDICATED PORTAL LOGIN CARDS */}
      <div className="space-y-4">
        <h2 className="text-xs font-black text-slate-400 text-center uppercase tracking-widest">
          SELECT YOUR DEDICATED V2 PORTAL TO SIGN IN:
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Portal 1: Passenger Portal Login */}
          <div className="bg-white rounded-[28px] p-6 border-2 border-slate-200 hover:border-[#292928] transition-all shadow-md hover:shadow-xl space-y-5 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-3.5 rounded-2xl bg-[#292928] text-[#c3f832]">
                  <UserCheck className="w-7 h-7" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-black bg-[#c3f832] text-[#292928]">
                  Public V2 App
                </span>
              </div>

              <div>
                <h3 className="font-black text-2xl text-[#292928] group-hover:text-black transition-colors">
                  Passenger Portal V2
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 font-medium leading-relaxed">
                  Sign in with email/mobile to report bus stop overcrowding, view GPS nearest stops, and track real-time spare bus arrival (`INC-CBE-XXXXXX`).
                </p>
              </div>

              <div className="space-y-1.5 pt-1 text-xs text-slate-700 font-bold">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#292928]" />
                  <span>Report Overcrowding at stops</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#292928]" />
                  <span>Live GPS arrival timeline</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleOpenPortalLogin('PASSENGER')}
              className="w-full py-4 px-4 rounded-2xl bg-[#292928] hover:bg-black text-[#c3f832] font-black text-xs shadow-md transition-all flex items-center justify-center space-x-2"
            >
              <Lock className="w-4 h-4" />
              <span>ENTER PASSENGER PORTAL</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Portal 2: Bus Conductor Portal Login */}
          <div className="bg-white rounded-[28px] p-6 border-2 border-slate-200 hover:border-[#292928] transition-all shadow-md hover:shadow-xl space-y-5 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-3.5 rounded-2xl bg-[#292928] text-[#c3f832]">
                  <ShieldAlert className="w-7 h-7" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-black bg-[#c3f832] text-[#292928]">
                  Handheld Terminal V2
                </span>
              </div>

              <div>
                <h3 className="font-black text-2xl text-[#292928] group-hover:text-black transition-colors">
                  Conductor Terminal V2
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 font-medium leading-relaxed">
                  Sign in with Staff ID (`COND-21B-07`) and select duty bus. Receive real-time alerts for approaching stops and verify crowd conditions.
                </p>
              </div>

              <div className="space-y-1.5 pt-1 text-xs text-slate-700 font-bold">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#292928]" />
                  <span>Approaching stop alert verification</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#292928]" />
                  <span>Live passenger count estimation</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleOpenPortalLogin('CONDUCTOR')}
              className="w-full py-4 px-4 rounded-2xl bg-[#292928] hover:bg-black text-[#c3f832] font-black text-xs shadow-md transition-all flex items-center justify-center space-x-2"
            >
              <Lock className="w-4 h-4" />
              <span>ENTER CONDUCTOR TERMINAL</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Portal 3: Transport Officer Control Center Portal Login */}
          <div className="bg-white rounded-[28px] p-6 border-2 border-slate-200 hover:border-[#292928] transition-all shadow-md hover:shadow-xl space-y-5 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-3.5 rounded-2xl bg-[#292928] text-[#c3f832]">
                  <Shield className="w-7 h-7" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-black bg-[#c3f832] text-[#292928]">
                  Globetrans Control V2
                </span>
              </div>

              <div>
                <h3 className="font-black text-2xl text-[#292928] group-hover:text-black transition-colors">
                  Officer Control Center V2
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 font-medium leading-relaxed">
                  Sign in with Officer Badge ID (`OFFIC-CBE-04`). Globetrans control panel, Leaflet live moving bus map, verified crowd alerts, and emergency spare bus dispatch.
                </p>
              </div>

              <div className="space-y-1.5 pt-1 text-xs text-slate-700 font-bold">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#292928]" />
                  <span>Real-time GPS bus motion & live telemetry ticker</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#292928]" />
                  <span>Automated emergency arrival & resolution engine</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleOpenPortalLogin('OFFICER')}
              className="w-full py-4 px-4 rounded-2xl bg-[#292928] hover:bg-black text-[#c3f832] font-black text-xs shadow-md transition-all flex items-center justify-center space-x-2"
            >
              <Lock className="w-4 h-4" />
              <span>ENTER OFFICER CONTROL V2</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Portal 4: System Admin Portal Login */}
          <div className="bg-white rounded-[28px] p-6 border-2 border-slate-200 hover:border-[#292928] transition-all shadow-md hover:shadow-xl space-y-5 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-3.5 rounded-2xl bg-[#292928] text-[#c3f832]">
                  <Settings className="w-7 h-7" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-black bg-[#c3f832] text-[#292928]">
                  Root Admin V2
                </span>
              </div>

              <div>
                <h3 className="font-black text-2xl text-[#292928] group-hover:text-black transition-colors">
                  System Admin Console V2
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 font-medium leading-relaxed">
                  Sign in with Master Admin Key. Add/manage buses, configure route stops, assign conductors, review Recharts analytics, and manage system dataset.
                </p>
              </div>

              <div className="space-y-1.5 pt-1 text-xs text-slate-700 font-bold">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#292928]" />
                  <span>Manage fleet buses, routes & depots</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#292928]" />
                  <span>Recharts analytics & system settings</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleOpenPortalLogin('ADMIN')}
              className="w-full py-4 px-4 rounded-2xl bg-[#292928] hover:bg-black text-[#c3f832] font-black text-xs shadow-md transition-all flex items-center justify-center space-x-2"
            >
              <Lock className="w-4 h-4" />
              <span>ENTER ADMIN CONSOLE V2</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* Role Login Modal trigger */}
      {selectedTargetRole && (
        <PortalLoginModal
          isOpen={!!selectedTargetRole}
          onClose={() => setSelectedTargetRole(null)}
          targetRole={selectedTargetRole}
        />
      )}

    </div>
  );
};
