import React from 'react';
import { useTransit } from '../../context/TransitContext';
import { 
  AlertTriangle, 
  MapPin, 
  Bus, 
  Clock, 
  ArrowRight, 
  Compass,
  CheckCircle2
} from 'lucide-react';

export const PassengerHome = () => {
  const { setCurrentView, stops, incidents, setActiveIncidentId } = useTransit();
  const currentStop = stops[0]; // Gandhipuram Bus Stand
  const userIncidents = incidents.slice(0, 3);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6 text-[#292928]">
      
      {/* Top Greeting Header Card */}
      <div className="bg-[#292928] text-white p-6 sm:p-8 rounded-[28px] shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
          <Bus className="w-48 h-48 text-[#c3f832]" />
        </div>
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#c3f832] text-[#292928]">
            <Compass className="w-3.5 h-3.5 mr-1.5" />
            Coimbatore Transit Passenger App
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Good Morning, Passenger 👋
          </h1>
          <p className="text-slate-300 text-sm">
            Experiencing heavy crowd or stranded passengers at a bus stop? Report it immediately to get a spare bus dispatched.
          </p>
        </div>
      </div>

      {/* Main Call To Action Button - Large Primary Button */}
      <div className="space-y-3">
        <button
          onClick={() => setCurrentView('report')}
          className="w-full group py-5 px-6 rounded-[24px] bg-[#292928] hover:bg-black text-[#c3f832] font-black text-lg sm:text-xl shadow-2xl transition-all border-2 border-[#c3f832] flex items-center justify-between"
        >
          <div className="flex items-center space-x-3 text-left">
            <div className="p-3 bg-[#c3f832] text-[#292928] rounded-2xl">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div>
              <span className="block tracking-wide font-black">REPORT OVERCROWDING</span>
              <span className="text-xs text-slate-300 font-medium">Alert conductors & dispatch spare bus</span>
            </div>
          </div>
          <ArrowRight className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Nearest Bus Stop Information Card */}
      <div className="bg-white rounded-[28px] p-6 border border-slate-200 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-[#292928] font-black text-sm">
            <MapPin className="w-4 h-4 text-[#292928]" />
            <span>Detected Location & Nearest Bus Stop</span>
          </div>
          <span className="px-3 py-0.5 rounded-full text-[10px] font-black bg-[#c3f832] text-[#292928]">
            GPS Active
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#f8f8f8] border border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-black text-[#292928] text-base">{currentStop.name}</h3>
            <p className="text-xs text-slate-500 mt-0.5">Code: {currentStop.code} • Traffic: <span className="text-amber-700 font-extrabold">{currentStop.passengerTraffic}</span></p>
          </div>
          <button 
            onClick={() => setCurrentView('report')}
            className="px-3.5 py-2 rounded-xl bg-[#292928] hover:bg-black text-white text-xs font-bold transition-colors"
          >
            Select Stop
          </button>
        </div>

        <div>
          <p className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2">Passing Bus Routes:</p>
          <div className="flex flex-wrap gap-2">
            {currentStop.routes.map(rt => (
              <span key={rt} className="px-3 py-1 rounded-xl bg-[#f8f8f8] text-[#292928] text-xs font-black border border-slate-200 flex items-center space-x-1">
                <Bus className="w-3.5 h-3.5 text-blue-600" />
                <span>Route {rt}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Active Incident Tracking List */}
      <div className="bg-white rounded-[28px] p-6 border border-slate-200 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-[#292928] text-sm flex items-center space-x-2">
            <Clock className="w-4 h-4 text-blue-600" />
            <span>My Submitted Reports & Status Tracker</span>
          </h3>
          <span className="text-xs text-slate-500 font-bold">{userIncidents.length} Active</span>
        </div>

        <div className="space-y-2.5">
          {userIncidents.map(inc => (
            <div
              key={inc.id}
              onClick={() => {
                setActiveIncidentId(inc.id);
                setCurrentView('track');
              }}
              className="p-4 rounded-2xl bg-[#f8f8f8] hover:bg-white border border-slate-200 transition-all cursor-pointer flex items-center justify-between group shadow-sm hover:shadow-md"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-black text-xs text-[#292928] group-hover:text-blue-600 transition-colors">#{inc.id}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                    inc.status === 'VERIFIED' ? 'bg-[#c3f832] text-[#292928]' :
                    inc.status === 'BUS_DISPATCHED' ? 'bg-[#292928] text-[#c3f832]' :
                    'bg-slate-200 text-slate-800'
                  }`}>
                    {inc.status.replace(/_/g, ' ')}
                  </span>
                </div>
                <p className="text-xs text-[#292928] font-bold">{inc.stopName} (Route {inc.routeNumber})</p>
                <p className="text-[11px] text-slate-500 font-medium">Severity: <strong className="text-red-600">{inc.reportedCrowd}</strong></p>
              </div>

              <div className="flex items-center space-x-1.5 text-xs font-black text-[#292928] group-hover:translate-x-1 transition-transform">
                <span>Track</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
