import React, { useState } from 'react';
import { useTransit } from '../../context/TransitContext';
import { MapView } from '../common/MapView';
import { 
  Bus, 
  Filter, 
  Navigation
} from 'lucide-react';

export const LiveMapPage = () => {
  const { buses, incidents, stops } = useTransit();
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedBus, setSelectedBus] = useState(null);

  const filteredBuses = buses.filter(b => {
    if (statusFilter === 'SPARE') return b.status === 'AVAILABLE';
    if (statusFilter === 'DISPATCHED') return b.status === 'DISPATCHED';
    if (statusFilter === 'IN_SERVICE') return b.status === 'IN_SERVICE';
    return true;
  });

  return (
    <div className="space-y-4 font-sans text-[#292928]">
      
      {/* Top Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-[28px] border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-2">
          <Navigation className="w-5 h-5 text-[#292928]" />
          <h2 className="text-lg font-black text-[#292928]">Coimbatore Fullscreen Live Transit Tracking</h2>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center space-x-1.5 bg-[#f8f8f8] p-1.5 rounded-2xl border border-slate-200">
          <span className="text-xs font-bold text-slate-500 px-2 flex items-center">
            <Filter className="w-3.5 h-3.5 mr-1" />
            Filter:
          </span>
          {[
            { id: 'ALL', label: 'All Fleet' },
            { id: 'SPARE', label: 'Spare Available' },
            { id: 'DISPATCHED', label: 'Dispatched' },
            { id: 'IN_SERVICE', label: 'In Service' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setStatusFilter(item.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
                statusFilter === item.id 
                  ? 'bg-[#292928] text-white shadow-md' 
                  : 'text-slate-600 hover:text-[#292928]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Map Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3">
          <MapView 
            incidents={incidents}
            buses={filteredBuses}
            stops={stops}
            height="620px"
            onSelectBus={(bus) => setSelectedBus(bus)}
          />
        </div>

        {/* Bus Detail Sidebar Drawer */}
        <div className="bg-white rounded-[28px] p-6 border border-slate-200 space-y-4 shadow-sm">
          <h3 className="text-base font-black text-[#292928] flex items-center space-x-2 border-b border-slate-200 pb-3">
            <Bus className="w-4 h-4 text-[#292928]" />
            <span>Bus Inspector</span>
          </h3>

          {selectedBus ? (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#f8f8f8] border border-slate-200 space-y-2">
                <span className="text-[10px] font-mono text-slate-500 font-extrabold uppercase">BUS REGISTRATION</span>
                <h4 className="text-xl font-black text-[#292928]">{selectedBus.busNumber}</h4>
                <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                  selectedBus.status === 'AVAILABLE' ? 'bg-[#c3f832] text-[#292928]' :
                  selectedBus.status === 'DISPATCHED' ? 'bg-[#292928] text-[#c3f832]' :
                  'bg-slate-200 text-slate-800'
                }`}>
                  {selectedBus.status}
                </span>
              </div>

              <div className="space-y-2 text-xs text-[#292928]">
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Bus Type:</span>
                  <span className="font-bold">{selectedBus.busType}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Home Depot:</span>
                  <span className="font-bold">{selectedBus.depot}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Assigned Route:</span>
                  <span className="font-black text-blue-600">Route {selectedBus.assignedRoute}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Capacity:</span>
                  <span className="font-bold">{selectedBus.capacity} passengers</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Driver:</span>
                  <span className="font-bold">{selectedBus.driverName}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Fuel Level:</span>
                  <span className="font-black text-emerald-600">{selectedBus.fuelLevelPercent}%</span>
                </div>
              </div>

              {selectedBus.dispatchedToStop && (
                <div className="p-3.5 rounded-2xl bg-[#292928] text-white space-y-1">
                  <p className="text-[10px] font-black text-[#c3f832] uppercase">Emergency Destination</p>
                  <p className="text-xs font-black">{selectedBus.dispatchedToStop}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs bg-[#f8f8f8] rounded-2xl space-y-2">
              <Bus className="w-8 h-8 text-slate-400 mx-auto" />
              <p>Click any bus icon on the map to inspect live vehicle telemetry.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
