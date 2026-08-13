import React, { useState } from 'react';
import { useTransit } from '../../context/TransitContext';
import { Modal } from '../common/Modal';
import { 
  Bus, 
  ShieldAlert, 
  CheckCircle, 
  MapPin, 
  Clock, 
  Users, 
  AlertTriangle,
  Radio,
  FileText
} from 'lucide-react';

export const ConductorDashboard = () => {
  const { incidents, verifyIncident, showToast } = useTransit();
  
  const pendingIncidents = incidents.filter(i => i.status === 'WAITING_FOR_VERIFICATION');

  const [activeModalIncident, setActiveModalIncident] = useState(null);
  const [actualCrowd, setActualCrowd] = useState('Severe');
  const [passengerEstimate, setPassengerEstimate] = useState('80');
  const [busOccupancy, setBusOccupancy] = useState('85% Full');
  const [remarks, setRemarks] = useState('Confirmed heavy rush of 80+ passengers waiting at stop.');

  const handleOpenVerifyModal = (inc) => {
    setActiveModalIncident(inc);
    setActualCrowd(inc.reportedCrowd || 'Severe');
    setPassengerEstimate(inc.passengerCountEstimate || '80');
  };

  const handleConfirmVerification = (isConfirmed) => {
    if (!activeModalIncident) return;

    verifyIncident(activeModalIncident.id, {
      isConfirmed,
      actualCrowd: isConfirmed ? actualCrowd : 'Normal',
      passengerEstimate: isConfirmed ? passengerEstimate : '15',
      remarks: remarks,
      conductorName: 'S. Murugan (Bus 21B-07)'
    });

    setActiveModalIncident(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 text-[#292928]">
      
      {/* Top Banner */}
      <div className="bg-[#292928] text-white p-6 rounded-[28px] shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-[#c3f832] text-[#292928] rounded-2xl">
              <Bus className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-black text-xl text-white">Bus 21B-07</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-black bg-[#c3f832] text-[#292928]">
                  TN-38-N102
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Route: <strong className="text-white font-extrabold">21B (Gandhipuram ↔ Ukkadam)</strong> • Conductor: S. Murugan
              </p>
            </div>
          </div>

          <div className="px-4 py-2 rounded-2xl bg-black/40 border border-slate-700 text-xs space-y-1">
            <div className="text-slate-300">Current Stop: <span className="text-white font-bold">Ukkadam</span></div>
            <div className="text-[#c3f832] font-black flex items-center space-x-1">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>Approaching: Gandhipuram</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Alert Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black text-[#292928] flex items-center space-x-2">
            <ShieldAlert className="w-5 h-5 text-amber-600" />
            <span>Upcoming Overcrowding Reports ({pendingIncidents.length})</span>
          </h2>
          <span className="text-xs font-bold text-slate-500">Verification Required</span>
        </div>

        {pendingIncidents.length === 0 ? (
          <div className="bg-white rounded-[28px] p-8 border border-slate-200 text-center space-y-3 shadow-sm">
            <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="text-sm font-black text-[#292928]">No Pending Alerts for Route 21B</h3>
            <p className="text-xs text-slate-500 font-medium max-w-sm mx-auto">
              All passenger overcrowding reports on your approaching bus stops have been verified.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {pendingIncidents.map(inc => (
              <div
                key={inc.id}
                className="bg-white rounded-[28px] p-6 border-2 border-[#292928] shadow-lg space-y-4 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 px-3.5 py-1 bg-[#c3f832] text-[#292928] font-black text-[10px] uppercase rounded-bl-2xl tracking-wider border-b border-l border-[#292928]">
                  ⚠️ Alert Received
                </div>

                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-mono text-slate-400 font-bold">Incident #{inc.id}</span>
                    <h3 className="text-xl font-black text-[#292928] flex items-center space-x-2 mt-0.5">
                      <MapPin className="w-5 h-5 text-red-600" />
                      <span>{inc.stopName}</span>
                    </h3>
                    <p className="text-xs text-slate-600 font-medium mt-1">
                      Route Number: <strong className="text-[#292928]">{inc.routeNumber}</strong>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 bg-[#f8f8f8] p-4 rounded-2xl border border-slate-200 text-center">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Reported Crowd</span>
                    <span className="block font-black text-red-600 text-sm mt-0.5">{inc.reportedCrowd}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Passengers</span>
                    <span className="block font-black text-[#292928] text-sm mt-0.5">~{inc.passengerCountEstimate}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Time</span>
                    <span className="block font-bold text-slate-700 text-xs mt-0.5">
                      {new Date(inc.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>

                {inc.description && (
                  <p className="text-xs text-slate-600 bg-[#f8f8f8] p-3 rounded-xl border border-slate-200 italic font-medium">
                    "{inc.description}"
                  </p>
                )}

                <button
                  onClick={() => handleOpenVerifyModal(inc)}
                  className="w-full py-4 px-4 rounded-2xl bg-[#292928] hover:bg-black text-[#c3f832] font-black text-sm transition-all shadow-lg flex items-center justify-center space-x-2"
                >
                  <ShieldAlert className="w-5 h-5" />
                  <span>VERIFY CROWD CONDITION</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Verification Dialog Modal */}
      <Modal
        isOpen={!!activeModalIncident}
        onClose={() => setActiveModalIncident(null)}
        title={`Conductor Verification - ${activeModalIncident?.id}`}
        maxWidth="max-w-lg"
      >
        {activeModalIncident && (
          <div className="space-y-5 text-[#292928]">
            
            <div className="bg-[#f8f8f8] p-3.5 rounded-2xl border border-slate-200">
              <p className="text-xs text-slate-600 font-medium">
                Stop: <strong className="text-[#292928]">{activeModalIncident.stopName}</strong> • Route: <strong className="text-[#292928]">{activeModalIncident.routeNumber}</strong>
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-[#292928] uppercase tracking-wider">
                Select Actual Crowd Level at Stop:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['Normal', 'Moderate', 'High', 'Severe'].map(level => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setActualCrowd(level)}
                    className={`py-3 px-3 rounded-2xl text-xs font-black transition-all border-2 ${
                      actualCrowd === level
                        ? 'bg-[#292928] text-[#c3f832] border-[#292928]'
                        : 'bg-[#f8f8f8] border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Estimated Waiting Count</label>
                <input
                  type="number"
                  value={passengerEstimate}
                  onChange={(e) => setPassengerEstimate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] font-bold text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Current Bus Occupancy</label>
                <input
                  type="text"
                  value={busOccupancy}
                  onChange={(e) => setBusOccupancy(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] font-bold text-xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">Conductor Remarks</label>
              <textarea
                rows={2}
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] font-bold text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleConfirmVerification(false)}
                className="py-3 px-4 rounded-2xl bg-[#f8f8f8] hover:bg-slate-200 text-slate-700 font-extrabold text-xs border border-slate-200 transition-colors"
              >
                Reject (Normal Crowd)
              </button>

              <button
                type="button"
                onClick={() => handleConfirmVerification(true)}
                className="py-3 px-4 rounded-2xl bg-[#292928] hover:bg-black text-[#c3f832] font-black text-xs shadow-md transition-colors"
              >
                Confirm Verification
              </button>
            </div>

          </div>
        )}
      </Modal>

    </div>
  );
};
