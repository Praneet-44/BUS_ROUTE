import React, { useState } from 'react';
import { useTransit } from '../../context/TransitContext';
import { MapView } from '../common/MapView';
import { DispatchModal } from './DispatchModal';
import { 
  AlertTriangle, 
  Bus, 
  CheckCircle2, 
  Clock, 
  ShieldAlert, 
  Radio, 
  MapPin, 
  TrendingUp, 
  Zap, 
  Navigation,
  ChevronRight,
  Filter,
  Check,
  Play,
  Pause,
  Activity,
  Rss,
  Phone,
  MessageSquare,
  User,
  ArrowRight
} from 'lucide-react';

export const OfficerDashboard = () => {
  const { 
    incidents, 
    buses, 
    stops, 
    resolveIncident, 
    setCurrentView, 
    isRealtimeSimActive, 
    toggleRealtimeSim, 
    realtimeLogs 
  } = useTransit();
  
  const [selectedIncidentForDispatch, setSelectedIncidentForDispatch] = useState(null);
  const [activeTab, setActiveTab] = useState('ACTIVE'); // ACTIVE, RESOLVED

  // KPI Calculations
  const activeIncidents = incidents.filter(i => i.status !== 'RESOLVED' && i.status !== 'REJECTED');
  const resolvedIncidents = incidents.filter(i => i.status === 'RESOLVED');
  const verifiedCrowding = incidents.filter(i => i.status === 'VERIFIED');
  const availableBuses = buses.filter(b => b.status === 'AVAILABLE');
  const dispatchedBuses = buses.filter(b => b.status === 'DISPATCHED');

  const displayedIncidents = activeTab === 'ACTIVE' ? activeIncidents : resolvedIncidents;

  return (
    <div className="space-y-6 font-sans text-[#292928]">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-black text-[#292928] tracking-tight">
              Coimbatore Transit Control
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-[#c3f832] text-[#292928] border border-[#292928]/20">
              GLOBETRANS V2
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Real-time Overcrowding Monitoring & Emergency Fleet Dispatch System
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={toggleRealtimeSim}
            className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all border flex items-center space-x-2 ${
              isRealtimeSimActive 
                ? 'bg-[#c3f832] border-[#292928] text-[#292928] shadow-sm' 
                : 'bg-amber-100 border-amber-300 text-amber-900'
            }`}
          >
            {isRealtimeSimActive ? (
              <>
                <Pause className="w-3.5 h-3.5 text-[#292928]" />
                <span>GPS Simulation: LIVE</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-amber-800" />
                <span>GPS Simulation: PAUSED</span>
              </>
            )}
          </button>

          <button
            onClick={() => setCurrentView('live-map')}
            className="px-4 py-2 rounded-2xl bg-[#292928] hover:bg-black text-[#c3f832] text-xs font-bold transition-colors shadow-md flex items-center space-x-1.5"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Fullscreen Live Map</span>
          </button>
        </div>
      </div>

      {/* Real-Time Live Telemetry Broadcast Ticker */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200 flex items-center space-x-3 overflow-hidden shadow-sm">
        <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#292928] text-[#c3f832] text-xs font-extrabold shrink-0">
          <Rss className="w-3.5 h-3.5 animate-pulse" />
          <span>V2 GPS FEED:</span>
        </div>
        <div className="overflow-x-auto whitespace-nowrap text-xs text-[#292928] font-mono scrollbar-none">
          {realtimeLogs.length > 0 ? (
            <span className="inline-flex items-center space-x-3">
              <span className="text-slate-400">[{realtimeLogs[0].time}]</span>
              <span className="text-[#292928] font-bold">{realtimeLogs[0].text}</span>
            </span>
          ) : (
            <span className="text-slate-400">Listening to live Coimbatore TNSTC GPS telemetry feed...</span>
          )}
        </div>
      </div>

      {/* KPI Stats Grid Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        
        <div className="p-4 rounded-3xl bg-white border border-slate-200 space-y-1 shadow-sm">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Active Incidents</span>
          <p className="text-2xl font-black text-[#292928]">{activeIncidents.length}</p>
          <p className="text-[10px] text-slate-500 font-semibold">Live in Coimbatore</p>
        </div>

        <div className="p-4 rounded-3xl bg-white border border-slate-200 space-y-1 shadow-sm">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Awaiting Verify</span>
          <p className="text-2xl font-black text-amber-600">{incidents.filter(i => i.status === 'WAITING_FOR_VERIFICATION').length}</p>
          <p className="text-[10px] text-slate-500 font-semibold">Conductor pending</p>
        </div>

        <div className="p-4 rounded-3xl bg-[#292928] text-white space-y-1 shadow-md border border-[#292928]">
          <span className="text-[10px] font-extrabold text-[#c3f832] uppercase tracking-widest">Verified Crowd</span>
          <p className="text-2xl font-black text-[#c3f832]">{verifiedCrowding.length}</p>
          <p className="text-[10px] text-slate-300 font-semibold">Action Required</p>
        </div>

        <div className="p-4 rounded-3xl bg-white border border-slate-200 space-y-1 shadow-sm">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Spare Buses</span>
          <p className="text-2xl font-black text-emerald-600">{availableBuses.length}</p>
          <p className="text-[10px] text-slate-500 font-semibold">Ready in Depots</p>
        </div>

        <div className="p-4 rounded-3xl bg-white border border-slate-200 space-y-1 shadow-sm">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Dispatched</span>
          <p className="text-2xl font-black text-blue-600">{dispatchedBuses.length}</p>
          <p className="text-[10px] text-slate-500 font-semibold">En route to stops</p>
        </div>

        <div className="p-4 rounded-3xl bg-[#c3f832] text-[#292928] space-y-1 shadow-sm border border-[#292928]/20">
          <span className="text-[10px] font-black uppercase tracking-widest text-[#292928]/70">Avg Response</span>
          <p className="text-2xl font-black">7 min</p>
          <p className="text-[10px] font-extrabold">⚡ Real-time dynamic</p>
        </div>

      </div>

      {/* Main Split Layout: Left Incident Cards & Right Leaflet Light Map (Matching Screenshot Layout!) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column (5 Cols): Globetrans Incident List Card */}
        <div className="lg:col-span-5 bg-white rounded-[28px] p-6 border border-slate-200 shadow-lg space-y-5 flex flex-col justify-between">
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-[#292928]">Incidents & Fleet</h2>
              <span className="text-xs font-bold text-slate-400">{displayedIncidents.length} Records</span>
            </div>

            {/* Dark Charcoal Pill Tab Switcher (MatchingScreenshot: "On the way" vs "Delivered") */}
            <div className="flex items-center bg-[#f8f8f8] p-1.5 rounded-2xl border border-slate-200">
              <button
                onClick={() => setActiveTab('ACTIVE')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-black transition-all ${
                  activeTab === 'ACTIVE'
                    ? 'bg-[#292928] text-white shadow-md'
                    : 'text-slate-500 hover:text-[#292928]'
                }`}
              >
                Active Incidents ({activeIncidents.length})
              </button>
              <button
                onClick={() => setActiveTab('RESOLVED')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-black transition-all ${
                  activeTab === 'RESOLVED'
                    ? 'bg-[#292928] text-white shadow-md'
                    : 'text-slate-500 hover:text-[#292928]'
                }`}
              >
                Resolved ({resolvedIncidents.length})
              </button>
            </div>

            {/* Scrollable Incident Cards List */}
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
              {displayedIncidents.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs bg-[#f8f8f8] rounded-2xl">
                  No incidents under this tab.
                </div>
              ) : (
                displayedIncidents.map(inc => {
                  const isVerified = inc.status === 'VERIFIED';
                  const isDispatched = inc.status === 'BUS_DISPATCHED';

                  return (
                    <div
                      key={inc.id}
                      className={`p-5 rounded-3xl border transition-all space-y-4 ${
                        isVerified
                          ? 'bg-white border-[#292928] shadow-md ring-2 ring-[#c3f832]'
                          : 'bg-[#f8f8f8] border-slate-200'
                      }`}
                    >
                      {/* Card Header: Route & Status Badge */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-extrabold text-base text-[#292928]">
                            {inc.stopName} <span className="text-slate-400 font-normal">→ Route {inc.routeNumber}</span>
                          </h3>
                          <p className="text-xs text-slate-500 font-medium">Order / Incident ID #{inc.id}</p>
                        </div>

                        {/* Status Badge (Matching Screenshot Lime Badge Style!) */}
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          isVerified ? 'bg-[#c3f832] text-[#292928]' :
                          isDispatched ? 'bg-[#292928] text-[#c3f832]' :
                          'bg-purple-100 text-purple-700'
                        }`}>
                          {inc.status.replace(/_/g, ' ')}
                        </span>
                      </div>

                      {/* Neon Lime Progress Bar */}
                      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-[#c3f832] h-full rounded-full transition-all duration-500"
                          style={{ width: isDispatched ? '85%' : isVerified ? '50%' : '25%' }}
                        />
                      </div>

                      {/* Metric Breakdown Grid */}
                      <div className="grid grid-cols-4 gap-2 text-center text-xs pt-1">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Reporter</span>
                          <span className="block font-bold text-[#292928] truncate">{inc.reporterName || 'Passenger'}</span>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Reported</span>
                          <span className="block font-bold text-[#292928]">
                            {new Date(inc.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Distance</span>
                          <span className="block font-bold text-[#292928]">1.8 km</span>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Crowd Load</span>
                          <span className="block font-black text-red-600">~{inc.passengerCountEstimate} people</span>
                        </div>
                      </div>

                      {/* Conductor / Staff Contact Row (Matching Screenshot Avatar & Action Buttons!) */}
                      <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                        <div className="flex items-center space-x-2.5">
                          <div className="w-9 h-9 rounded-full bg-[#292928] text-[#c3f832] flex items-center justify-center font-bold text-xs">
                            <User className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="block text-xs font-extrabold text-[#292928]">
                              {inc.verifiedByConductor || 'Conductor Verification'}
                            </span>
                            <span className="block text-[10px] text-slate-500">Duty Staff On-Site</span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <button className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-[#292928] transition-colors">
                            <MessageSquare className="w-4 h-4" />
                          </button>
                          <button className="p-2 rounded-full bg-[#292928] text-[#c3f832] hover:bg-black transition-colors">
                            <Phone className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Action Button */}
                      <div className="pt-1">
                        {isVerified ? (
                          <button
                            onClick={() => setSelectedIncidentForDispatch(inc)}
                            className="w-full py-3 px-4 rounded-2xl bg-[#292928] hover:bg-black text-[#c3f832] font-black text-xs transition-all shadow-md flex items-center justify-center space-x-2"
                          >
                            <Bus className="w-4 h-4" />
                            <span>DISPATCH SPARE BUS</span>
                          </button>
                        ) : isDispatched ? (
                          <button
                            onClick={() => resolveIncident(inc.id)}
                            className="w-full py-3 px-4 rounded-2xl bg-[#c3f832] hover:bg-[#b2eb22] text-[#292928] font-black text-xs transition-all shadow-md flex items-center justify-center space-x-2"
                          >
                            <Check className="w-4 h-4" />
                            <span>MARK INCIDENT RESOLVED</span>
                          </button>
                        ) : (
                          <div className="text-[11px] text-amber-700 font-bold text-center bg-amber-50 py-2 rounded-xl border border-amber-200">
                            Awaiting Conductor Verification
                          </div>
                        )}
                      </div>

                    </div>
                  );
                })
              )}
            </div>
          </div>

        </div>

        {/* Right Column (7 Cols): Light Voyager Map (Matching Screenshot Map View!) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-black text-[#292928] flex items-center space-x-2">
              <Navigation className="w-4 h-4 text-[#292928]" />
              <span>Coimbatore Transit Map (CartoDB Light Tiles)</span>
            </h3>
            <div className="flex items-center space-x-3 text-xs font-bold text-slate-600">
              <span className="flex items-center"><span className="w-2.5 h-2.5 rounded-full bg-red-600 mr-1"></span> Severe</span>
              <span className="flex items-center"><span className="w-2.5 h-2.5 rounded-full bg-[#c3f832] border border-[#292928] mr-1"></span> Spare Bus</span>
            </div>
          </div>

          <MapView 
            incidents={incidents}
            buses={buses}
            stops={stops}
            height="580px"
            onSelectIncident={(inc) => {
              if (inc.status === 'VERIFIED') setSelectedIncidentForDispatch(inc);
            }}
          />
        </div>

      </div>

      {/* Bottom Spare Bus Resources Table */}
      <div className="bg-white rounded-[28px] p-6 border border-slate-200 space-y-4 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bus className="w-5 h-5 text-[#292928]" />
            <h3 className="text-base font-black text-[#292928]">Available Spare Bus Fleet Resources</h3>
          </div>
          <span className="text-xs font-extrabold text-[#292928] bg-[#c3f832] px-3 py-1 rounded-full">
            {availableBuses.length} Spare Buses Ready in Depots
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#292928]">
            <thead className="bg-[#f8f8f8] text-slate-500 font-extrabold uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-3.5">Bus Registration</th>
                <th className="p-3.5">Bus Type</th>
                <th className="p-3.5">Depot</th>
                <th className="p-3.5">Assigned Route</th>
                <th className="p-3.5">Live Speed</th>
                <th className="p-3.5">Fuel</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {buses.map((bus) => (
                <tr key={bus.id} className="hover:bg-[#f8f8f8] transition-colors">
                  <td className="p-3.5 font-black text-[#292928] font-mono">{bus.busNumber}</td>
                  <td className="p-3.5 text-slate-600 font-medium">{bus.busType}</td>
                  <td className="p-3.5 font-bold">{bus.depot}</td>
                  <td className="p-3.5 font-black text-blue-600">Route {bus.assignedRoute}</td>
                  <td className="p-3.5 font-extrabold text-amber-600">
                    {bus.speedKmh ? `${bus.speedKmh} km/h` : '0 km/h (Stationary)'}
                  </td>
                  <td className="p-3.5 font-extrabold text-emerald-600">{bus.fuelLevelPercent}%</td>
                  <td className="p-3.5">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                      bus.status === 'AVAILABLE' ? 'bg-[#c3f832] text-[#292928]' :
                      bus.status === 'DISPATCHED' ? 'bg-[#292928] text-[#c3f832]' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {bus.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    {bus.status === 'AVAILABLE' && verifiedCrowding.length > 0 ? (
                      <button
                        onClick={() => setSelectedIncidentForDispatch(verifiedCrowding[0])}
                        className="px-3.5 py-1.5 rounded-xl bg-[#292928] hover:bg-black text-[#c3f832] font-black text-[11px] transition-colors shadow-sm"
                      >
                        Quick Dispatch
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-400">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dispatch Modal trigger */}
      {selectedIncidentForDispatch && (
        <DispatchModal
          isOpen={!!selectedIncidentForDispatch}
          onClose={() => setSelectedIncidentForDispatch(null)}
          incident={selectedIncidentForDispatch}
        />
      )}

    </div>
  );
};
