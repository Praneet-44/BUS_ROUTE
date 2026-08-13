import React, { useState } from 'react';
import { useTransit } from '../../context/TransitContext';
import { Bus } from 'lucide-react';

export const FleetManagement = () => {
  const { buses, updateBusStatus } = useTransit();
  const [activeTab, setActiveTab] = useState('ALL');

  const filteredBuses = buses.filter(b => {
    if (activeTab === 'AVAILABLE') return b.status === 'AVAILABLE';
    if (activeTab === 'DISPATCHED') return b.status === 'DISPATCHED';
    if (activeTab === 'IN_SERVICE') return b.status === 'IN_SERVICE';
    if (activeTab === 'MAINTENANCE') return b.status === 'MAINTENANCE';
    return true;
  });

  return (
    <div className="space-y-6 font-sans text-[#292928]">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-6 rounded-[28px] border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-xl font-black text-[#292928] flex items-center space-x-2">
            <Bus className="w-5 h-5 text-[#292928]" />
            <span>Coimbatore Bus Fleet Directory</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Monitor bus availability, depot assignments, fuel levels, and service readiness.
          </p>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center space-x-2 bg-white p-2 rounded-[24px] border border-slate-200 overflow-x-auto shadow-sm">
        {['ALL', 'AVAILABLE', 'DISPATCHED', 'IN_SERVICE', 'MAINTENANCE'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap ${
              activeTab === tab 
                ? 'bg-[#292928] text-[#c3f832] shadow-md' 
                : 'text-slate-600 hover:text-[#292928] hover:bg-[#f8f8f8]'
            }`}
          >
            {tab.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {/* Fleet Table */}
      <div className="bg-white rounded-[28px] border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#292928]">
            <thead className="bg-[#f8f8f8] text-slate-500 font-extrabold uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-4">Bus Registration</th>
                <th className="p-4">Type</th>
                <th className="p-4">Depot</th>
                <th className="p-4">Assigned Route</th>
                <th className="p-4">Capacity</th>
                <th className="p-4">Driver</th>
                <th className="p-4">Fuel</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Quick Toggle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBuses.map((bus) => (
                <tr key={bus.id} className="hover:bg-[#f8f8f8] transition-colors">
                  <td className="p-4 font-black text-[#292928] font-mono text-sm">{bus.busNumber}</td>
                  <td className="p-4 text-slate-600 font-medium">{bus.busType}</td>
                  <td className="p-4 font-bold">{bus.depot}</td>
                  <td className="p-4 font-black text-blue-600">Route {bus.assignedRoute}</td>
                  <td className="p-4 font-bold">{bus.capacity} seats</td>
                  <td className="p-4 text-slate-700 font-medium">{bus.driverName}</td>
                  <td className="p-4 font-black text-emerald-600">{bus.fuelLevelPercent}%</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                      bus.status === 'AVAILABLE' ? 'bg-[#c3f832] text-[#292928]' :
                      bus.status === 'DISPATCHED' ? 'bg-[#292928] text-[#c3f832]' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {bus.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <select
                      value={bus.status}
                      onChange={(e) => updateBusStatus(bus.id, e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-[#f8f8f8] border border-slate-200 text-xs font-bold text-[#292928] focus:outline-none"
                    >
                      <option value="AVAILABLE">AVAILABLE</option>
                      <option value="IN_SERVICE">IN SERVICE</option>
                      <option value="DISPATCHED">DISPATCHED</option>
                      <option value="MAINTENANCE">MAINTENANCE</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
