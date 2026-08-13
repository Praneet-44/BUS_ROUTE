import React from 'react';
import { useTransit } from '../../context/TransitContext';
import { Route, Bus, MapPin, ChevronRight } from 'lucide-react';

export const RouteManagement = () => {
  const { routes, incidents, buses } = useTransit();

  return (
    <div className="space-y-6 font-sans text-[#292928]">
      
      <div className="bg-white p-6 rounded-[28px] border border-slate-200 shadow-sm space-y-1">
        <h2 className="text-xl font-black text-[#292928] flex items-center space-x-2">
          <Route className="w-5 h-5 text-[#292928]" />
          <span>Coimbatore Bus Route Network</span>
        </h2>
        <p className="text-xs text-slate-500 font-medium">
          Manage key urban transit routes, stop sequences, and active bus allocations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {routes.map(route => {
          const routeIncidents = incidents.filter(i => i.routeNumber === route.number && i.status !== 'RESOLVED');
          const routeBuses = buses.filter(b => b.assignedRoute === route.number);

          return (
            <div
              key={route.id}
              className="bg-white rounded-[28px] p-6 border border-slate-200 space-y-4 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <span className="px-3 py-1 rounded-full bg-[#292928] text-[#c3f832] text-xs font-black">
                    Route {route.number}
                  </span>
                  <h3 className="text-base font-black text-[#292928] mt-2">{route.name}</h3>
                </div>
                <span className="px-3 py-0.5 rounded-full text-[10px] font-black bg-[#c3f832] text-[#292928]">
                  {route.status}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 bg-[#f8f8f8] p-3 rounded-2xl border border-slate-200 text-center text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Active Buses</span>
                  <span className="block font-black text-[#292928] text-sm mt-0.5">{routeBuses.length}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Frequency</span>
                  <span className="block font-black text-[#292928] text-sm mt-0.5">{route.frequencyMinutes} mins</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Incidents</span>
                  <span className={`block font-black text-sm mt-0.5 ${routeIncidents.length > 0 ? 'text-red-600' : 'text-slate-400'}`}>
                    {routeIncidents.length} Active
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-black text-slate-500 flex items-center space-x-1 uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5 text-[#292928]" />
                  <span>Stops Sequence:</span>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {route.stops.map((stopName, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-xl bg-[#f8f8f8] text-[#292928] text-xs font-bold border border-slate-200 flex items-center">
                      {stopName}
                      {idx < route.stops.length - 1 && (
                        <ChevronRight className="w-3 h-3 ml-1 text-slate-400" />
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
