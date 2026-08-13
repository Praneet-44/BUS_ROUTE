import React, { useState } from 'react';
import { useTransit } from '../../context/TransitContext';
import { Modal } from '../common/Modal';
import { 
  Settings, 
  Bus, 
  MapPin, 
  Plus, 
  RefreshCw
} from 'lucide-react';

export const AdminPanel = () => {
  const { buses, addBus, resetPrototypeData, stops, routes } = useTransit();
  const [isAddBusModalOpen, setIsAddBusModalOpen] = useState(false);

  const [newBusNumber, setNewBusNumber] = useState('TN-38-N109');
  const [newBusCapacity, setNewBusCapacity] = useState('60');
  const [newBusType, setNewBusType] = useState('Electric Transit Bus');
  const [newDepot, setNewDepot] = useState('Gandhipuram Central Depot');
  const [newAssignedRoute, setNewAssignedRoute] = useState('21B');
  const [newDriver, setNewDriver] = useState('R. Subramani');

  const handleAddBus = (e) => {
    e.preventDefault();
    addBus({
      busNumber: newBusNumber,
      capacity: newBusCapacity,
      busType: newBusType,
      depot: newDepot,
      assignedRoute: newAssignedRoute,
      driverName: newDriver,
      status: 'AVAILABLE'
    });
    setIsAddBusModalOpen(false);
  };

  return (
    <div className="space-y-6 font-sans text-[#292928]">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-6 rounded-[28px] border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-xl font-black text-[#292928] flex items-center space-x-2">
            <Settings className="w-5 h-5 text-[#292928]" />
            <span>Coimbatore Transit System Administration</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Manage user roles, conductors, fleet inventory, depots, and prototype state.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsAddBusModalOpen(true)}
            className="px-4 py-2.5 rounded-2xl bg-[#292928] hover:bg-black text-[#c3f832] text-xs font-black transition-colors shadow-md flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Bus to Fleet</span>
          </button>
        </div>
      </div>

      {/* Admin Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Module 1: Fleet Inventory Summary */}
        <div className="bg-white rounded-[28px] p-6 border border-slate-200 space-y-3 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="font-black text-[#292928] text-sm flex items-center space-x-2">
              <Bus className="w-4 h-4 text-[#292928]" />
              <span>Fleet Inventory</span>
            </h3>
            <span className="text-xs text-[#292928] bg-[#c3f832] px-2.5 py-0.5 rounded-full font-black">{buses.length} Registered</span>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Manage buses, capacities, assigned conductors, drivers, and depot allocations.
          </p>
          <button
            onClick={() => setIsAddBusModalOpen(true)}
            className="w-full py-2.5 px-3 rounded-2xl bg-[#f8f8f8] hover:bg-slate-200 text-[#292928] font-bold text-xs border border-slate-200 transition-colors"
          >
            Manage Bus Fleet
          </button>
        </div>

        {/* Module 2: Routes & Bus Stops */}
        <div className="bg-white rounded-[28px] p-6 border border-slate-200 space-y-3 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="font-black text-[#292928] text-sm flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-[#292928]" />
              <span>Stops & Route Network</span>
            </h3>
            <span className="text-xs text-[#292928] bg-[#c3f832] px-2.5 py-0.5 rounded-full font-black">{stops.length} Bus Stops</span>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Configure bus stop coordinates, major terminals, route intersections, and shelters.
          </p>
          <div className="text-xs text-slate-700 font-extrabold font-mono">
            {routes.length} Active City Routes Defined
          </div>
        </div>

        {/* Module 3: Reset State / Prototype Settings */}
        <div className="bg-white rounded-[28px] p-6 border border-slate-200 space-y-3 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="font-black text-[#292928] text-sm flex items-center space-x-2">
              <RefreshCw className="w-4 h-4 text-[#292928]" />
              <span>Prototype Controls</span>
            </h3>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Reset local mock state back to default Coimbatore operational scenario dataset.
          </p>
          <button
            onClick={resetPrototypeData}
            className="w-full py-2.5 px-3 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-xs border border-amber-200 transition-colors flex items-center justify-center space-x-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Demo Dataset</span>
          </button>
        </div>

      </div>

      {/* Add New Bus Modal */}
      <Modal
        isOpen={isAddBusModalOpen}
        onClose={() => setIsAddBusModalOpen(false)}
        title="Add New Bus to Coimbatore Fleet"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleAddBus} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-600">Bus Registration Number</label>
            <input
              type="text"
              required
              value={newBusNumber}
              onChange={(e) => setNewBusNumber(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] font-bold text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">Capacity (Seats)</label>
              <input
                type="number"
                required
                value={newBusCapacity}
                onChange={(e) => setNewBusCapacity(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] font-bold text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">Bus Type</label>
              <select
                value={newBusType}
                onChange={(e) => setNewBusType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] font-bold text-xs"
              >
                <option value="Electric Transit Bus">Electric Transit Bus</option>
                <option value="Standard Low-Floor Transit">Standard Low-Floor</option>
                <option value="Express Deluxe">Express Deluxe</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-600">Depot Allocation</label>
            <select
              value={newDepot}
              onChange={(e) => setNewDepot(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] font-bold text-xs"
            >
              <option value="Gandhipuram Central Depot">Gandhipuram Central Depot</option>
              <option value="Ukkadam South Depot">Ukkadam South Depot</option>
              <option value="Singanallur East Depot">Singanallur East Depot</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">Assigned Route</label>
              <input
                type="text"
                value={newAssignedRoute}
                onChange={(e) => setNewAssignedRoute(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] font-bold text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">Driver Name</label>
              <input
                type="text"
                value={newDriver}
                onChange={(e) => setNewDriver(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] font-bold text-xs"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-4 rounded-2xl bg-[#292928] hover:bg-black text-[#c3f832] font-black text-xs shadow-md transition-colors mt-2"
          >
            Add Bus to Active Fleet
          </button>
        </form>
      </Modal>

    </div>
  );
};
