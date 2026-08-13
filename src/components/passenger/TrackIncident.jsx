import React from 'react';
import { useTransit } from '../../context/TransitContext';
import { 
  CheckCircle2, 
  Clock, 
  Bus, 
  MapPin, 
  ArrowLeft, 
  Radio, 
  AlertCircle
} from 'lucide-react';

export const TrackIncident = () => {
  const { incidents, activeIncidentId, setCurrentView } = useTransit();
  
  const incident = incidents.find(i => i.id === activeIncidentId) || incidents[0];

  const isVerified = incident.status === 'VERIFIED' || incident.status === 'BUS_DISPATCHED' || incident.status === 'RESOLVED';
  const isDispatched = incident.status === 'BUS_DISPATCHED' || incident.status === 'RESOLVED';
  const isResolved = incident.status === 'RESOLVED';
  const isRejected = incident.status === 'REJECTED';

  const timelineSteps = [
    {
      title: 'Report Submitted',
      description: `Reported by passenger at ${new Date(incident.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      status: 'completed',
      time: 'Completed'
    },
    {
      title: 'Conductor Verification',
      description: isRejected 
        ? 'Conductor reported normal load. Report closed.' 
        : isVerified 
          ? `Verified by ${incident.verifiedByConductor || 'Approaching Conductor'}` 
          : 'Alert sent to approaching bus conductor for verification',
      status: isRejected ? 'failed' : isVerified ? 'completed' : 'current',
      time: incident.verifiedAt ? new Date(incident.verifiedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Pending'
    },
    {
      title: 'Transport Officer Review',
      description: isDispatched 
        ? 'Officer evaluated nearby depots and authorized dispatch' 
        : isVerified 
          ? 'Verified alert active on Transport Officer Control Center' 
          : 'Awaiting conductor verification before officer notification',
      status: isDispatched ? 'completed' : isVerified ? 'current' : 'upcoming',
      time: isDispatched ? 'Reviewed' : 'Awaiting'
    },
    {
      title: 'Spare Bus Dispatched',
      description: isDispatched 
        ? `Bus ${incident.dispatchedBusNumber} dispatched and en route to ${incident.stopName}` 
        : 'Spare bus will be dispatched upon officer approval',
      status: isDispatched ? 'completed' : 'upcoming',
      time: incident.dispatchedAt ? new Date(incident.dispatchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Pending'
    },
    {
      title: 'Incident Resolved',
      description: isResolved ? 'Spare bus arrived at stop and cleared overcrowding' : 'Bus arriving to handle passenger load',
      status: isResolved ? 'completed' : 'upcoming',
      time: isResolved ? 'Resolved' : 'Pending'
    }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6 text-[#292928]">
      
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentView('dashboard')}
          className="flex items-center space-x-2 text-xs font-black text-[#292928] hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <span className="text-xs font-black text-[#292928] bg-[#c3f832] px-3.5 py-1 rounded-full">
          Live Tracker
        </span>
      </div>

      <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-slate-200 shadow-lg space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-2">
          <div>
            <span className="text-xs font-mono font-black text-slate-400 uppercase tracking-widest">
              Incident / Order #{incident.id}
            </span>
            <h2 className="text-2xl font-black text-[#292928] mt-1">
              {incident.stopName}
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Route Number: <span className="font-extrabold text-[#292928]">{incident.routeNumber}</span> • Severity: <strong className="text-red-600">{incident.reportedCrowd}</strong>
            </p>
          </div>

          <div className="self-start sm:self-center">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-[#c3f832] text-[#292928] flex items-center space-x-1.5">
              <Radio className="w-3.5 h-3.5" />
              <span>{incident.status.replace(/_/g, ' ')}</span>
            </span>
          </div>
        </div>

        {/* Live Notification Banner */}
        {isDispatched && (
          <div className="p-5 rounded-3xl bg-[#292928] text-white space-y-2 shadow-md">
            <div className="flex items-center space-x-2 text-[#c3f832] font-black text-sm">
              <Bus className="w-5 h-5 animate-bounce" />
              <span>🚌 SPARE BUS DISPATCHED</span>
            </div>
            <p className="text-xs text-slate-300">
              Spare bus <strong className="text-white font-black">{incident.dispatchedBusNumber}</strong> has been dispatched to reduce overcrowding at <strong className="text-white">{incident.stopName}</strong>.
            </p>
            <div className="text-[11px] text-[#c3f832] font-bold flex items-center space-x-3 pt-1">
              <span>Status: On the way</span>
              <span>•</span>
              <span>ETA: 4-6 mins</span>
            </div>
          </div>
        )}

        {/* Timeline Visualization */}
        <div className="space-y-4">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
            Verification & Response Timeline
          </h3>

          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
            {timelineSteps.map((step, idx) => (
              <div key={idx} className="relative flex items-start space-x-4">
                
                <div className={`absolute -left-6 top-1 w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-black ${
                  step.status === 'completed' 
                    ? 'bg-[#292928] border-[#292928] text-[#c3f832]' :
                  step.status === 'failed'
                    ? 'bg-red-600 border-red-600 text-white' :
                  step.status === 'current'
                    ? 'bg-[#c3f832] border-[#292928] text-[#292928] animate-ping' :
                    'bg-slate-100 border-slate-300 text-slate-400'
                }`}>
                  {step.status === 'completed' ? '✓' : ''}
                </div>

                <div className="flex-1 bg-[#f8f8f8] p-4 rounded-2xl border border-slate-200">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-xs text-[#292928]">{step.title}</h4>
                    <span className="text-[10px] font-bold text-slate-400">{step.time}</span>
                  </div>
                  <p className="text-xs text-slate-600 font-medium mt-1">{step.description}</p>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
