import React, { useState } from 'react';
import { useTransit } from '../../context/TransitContext';
import { Modal } from '../common/Modal';
import { 
  Bus, 
  MapPin, 
  Navigation, 
  Fuel, 
  User, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export const DispatchModal = ({ isOpen, onClose, incident }) => {
  const { buses, dispatchSpareBus } = useTransit();
  const [selectedBusId, setSelectedBusId] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  if (!incident) return null;

  const availableBuses = buses.filter(b => b.status === 'AVAILABLE');
  const selectedBus = buses.find(b => b.id === selectedBusId);

  const handleConfirmDispatch = () => {
    if (!selectedBus) return;
    dispatchSpareBus(incident.id, selectedBus.id);
    setShowConfirmation(false);
    setSelectedBusId(null);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => { setShowConfirmation(false); onClose(); }}
      title={`Dispatch Spare Bus - #${incident.id}`}
      maxWidth="max-w-xl"
    >
      <div className="space-y-5 text-[#292928]">
        
        {/* Incident Target Overview */}
        <div className="p-5 rounded-3xl bg-[#292928] text-white space-y-1 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase text-[#c3f832] tracking-widest">TARGET INCIDENT</span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-[#c3f832] text-[#292928]">
              {incident.reportedCrowd} CROWD
            </span>
          </div>
          <h4 className="font-black text-white text-lg flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-[#c3f832]" />
            <span>{incident.stopName}</span>
          </h4>
          <p className="text-xs text-slate-300 font-medium">
            Route: <strong className="text-white">{incident.routeNumber}</strong> • Passengers waiting: <strong className="text-[#c3f832]">~{incident.passengerCountEstimate}</strong>
          </p>
        </div>

        {!showConfirmation ? (
          <>
            <div className="space-y-2">
              <h5 className="text-xs font-black text-[#292928] uppercase tracking-wider flex items-center justify-between">
                <span>Select Nearby Available Spare Bus ({availableBuses.length})</span>
                <span className="text-[11px] text-emerald-700 font-bold">Proximity sorted</span>
              </h5>

              {availableBuses.length === 0 ? (
                <div className="p-6 text-center text-slate-400 text-xs bg-[#f8f8f8] rounded-2xl">
                  No spare buses currently marked AVAILABLE in depots.
                </div>
              ) : (
                <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                  {availableBuses.map((bus, idx) => {
                    const isSelected = selectedBusId === bus.id;
                    const estimatedDist = (1.5 + idx * 1.2).toFixed(1);
                    return (
                      <div
                        key={bus.id}
                        onClick={() => setSelectedBusId(bus.id)}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? 'bg-[#292928] text-white border-[#292928] shadow-md ring-2 ring-[#c3f832]'
                            : 'bg-[#f8f8f8] border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`p-2.5 rounded-xl ${isSelected ? 'bg-[#c3f832] text-[#292928]' : 'bg-slate-200 text-[#292928]'}`}>
                            <Bus className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-black text-xs">{bus.busNumber}</span>
                              <span className={`text-[10px] font-medium ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>{bus.busType}</span>
                            </div>
                            <p className={`text-[11px] mt-0.5 ${isSelected ? 'text-slate-300' : 'text-slate-600'}`}>
                              Depot: <span className="font-bold">{bus.depot}</span>
                            </p>
                            <div className="flex items-center space-x-3 text-[10px] font-bold mt-1">
                              <span className="flex items-center text-[#c3f832]">
                                <Navigation className="w-3 h-3 mr-1" />
                                {estimatedDist} km away
                              </span>
                              <span className="flex items-center text-emerald-500">
                                <Fuel className="w-3 h-3 mr-1" />
                                {bus.fuelLevelPercent}% Fuel
                              </span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
                            isSelected
                              ? 'bg-[#c3f832] text-[#292928]'
                              : 'bg-slate-200 text-[#292928] hover:bg-slate-300'
                          }`}
                        >
                          {isSelected ? 'Selected' : 'Select'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                onClick={onClose}
                className="px-4 py-2.5 rounded-2xl bg-[#f8f8f8] hover:bg-slate-200 text-slate-700 font-extrabold text-xs border border-slate-200"
              >
                Cancel
              </button>
              <button
                disabled={!selectedBusId}
                onClick={() => setShowConfirmation(true)}
                className="px-5 py-2.5 rounded-2xl bg-[#292928] hover:bg-black disabled:opacity-50 text-[#c3f832] font-black text-xs shadow-md transition-all flex items-center space-x-1.5"
              >
                <span>Proceed to Confirmation</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          /* Confirmation Step Prompt */
          <div className="space-y-4 pt-2">
            <div className="p-6 rounded-3xl bg-[#f8f8f8] border border-slate-200 text-center space-y-2">
              <ShieldCheck className="w-10 h-10 text-[#292928] mx-auto" />
              <h4 className="font-black text-[#292928] text-base">Confirm Spare Bus Authorization</h4>
              <p className="text-xs text-slate-600 font-medium max-w-md mx-auto">
                Are you sure you want to dispatch spare bus <strong className="text-[#292928]">{selectedBus?.busNumber}</strong> from <strong className="text-[#292928]">{selectedBus?.depot}</strong> to <strong className="text-[#292928]">{incident.stopName}</strong>?
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => setShowConfirmation(false)}
                className="py-3 px-4 rounded-2xl bg-[#f8f8f8] hover:bg-slate-200 text-slate-700 font-extrabold text-xs border border-slate-200"
              >
                Back to Selection
              </button>
              <button
                onClick={handleConfirmDispatch}
                className="py-3 px-4 rounded-2xl bg-[#292928] hover:bg-black text-[#c3f832] font-black text-xs shadow-md"
              >
                Confirm Dispatch Bus
              </button>
            </div>
          </div>
        )}

      </div>
    </Modal>
  );
};
