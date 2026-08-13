import React, { useState } from 'react';
import { useTransit } from '../../context/TransitContext';
import { MapView } from '../common/MapView';
import { 
  AlertTriangle, 
  MapPin, 
  Bus, 
  Users, 
  FileText, 
  CheckCircle, 
  ArrowLeft
} from 'lucide-react';

export const ReportForm = () => {
  const { stops, routes, submitIncidentReport, setCurrentView, setActiveIncidentId } = useTransit();

  const [selectedStopId, setSelectedStopId] = useState(stops[0].id);
  const [selectedRouteNumber, setSelectedRouteNumber] = useState('21B');
  const [crowdLevel, setCrowdLevel] = useState('Severe');
  const [passengerCount, setPassengerCount] = useState('75');
  const [description, setDescription] = useState('Overcrowding at bus stop during morning rush hour. People stranded waiting for bus.');
  const [reporterName, setReporterName] = useState('Kavitha R.');
  const [photoPreview, setPhotoPreview] = useState('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=600');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentStop = stops.find(s => s.id === selectedStopId) || stops[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const selectedRouteObj = routes.find(r => r.number === selectedRouteNumber) || routes[0];
      const newInc = submitIncidentReport({
        stopId: currentStop.id,
        stopName: currentStop.name,
        routeId: selectedRouteObj.id,
        routeNumber: selectedRouteNumber,
        reportedCrowd: crowdLevel,
        passengerCountEstimate: passengerCount,
        reporterName: reporterName,
        description: description,
        photoUrl: photoPreview
      });

      setIsSubmitting(false);
      setActiveIncidentId(newInc.id);
      setCurrentView('track');
    }, 600);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6 text-[#292928]">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentView('dashboard')}
          className="flex items-center space-x-2 text-xs font-black text-[#292928] hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <span className="text-xs font-black text-[#292928] bg-[#c3f832] px-3.5 py-1 rounded-full">
          Passenger Overcrowding Report
        </span>
      </div>

      <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-slate-200 shadow-lg space-y-6">
        
        <div className="border-b border-slate-200 pb-4 space-y-1">
          <h2 className="text-xl font-black text-[#292928] flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <span>Report Bus Stop Overcrowding</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Submit real-time crowd conditions. Your report will be verified by approaching bus conductors before officer dispatch.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Step 1: Select Bus Stop */}
          <div className="space-y-2">
            <label className="text-xs font-black text-[#292928] uppercase tracking-wider flex items-center space-x-1.5">
              <MapPin className="w-4 h-4 text-[#292928]" />
              <span>1. Bus Stop Location *</span>
            </label>
            <select
              value={selectedStopId}
              onChange={(e) => setSelectedStopId(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] font-bold text-sm focus:outline-none focus:ring-2 focus:ring-[#292928]"
            >
              {stops.map(stop => (
                <option key={stop.id} value={stop.id}>
                  📍 {stop.name} ({stop.code})
                </option>
              ))}
            </select>
          </div>

          {/* Step 2: Select Route Number */}
          <div className="space-y-2">
            <label className="text-xs font-black text-[#292928] uppercase tracking-wider flex items-center space-x-1.5">
              <Bus className="w-4 h-4 text-blue-600" />
              <span>2. Bus Route Number *</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['21B', '1A', '4', '3'].map(rtNum => (
                <button
                  type="button"
                  key={rtNum}
                  onClick={() => setSelectedRouteNumber(rtNum)}
                  className={`py-3 px-3 rounded-2xl text-xs font-black transition-all border ${
                    selectedRouteNumber === rtNum
                      ? 'bg-[#292928] border-[#292928] text-[#c3f832] shadow-md'
                      : 'bg-[#f8f8f8] border-slate-200 text-slate-600 hover:text-[#292928]'
                  }`}
                >
                  Route {rtNum}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Crowd Level Selector */}
          <div className="space-y-2">
            <label className="text-xs font-black text-[#292928] uppercase tracking-wider flex items-center space-x-1.5">
              <Users className="w-4 h-4 text-[#292928]" />
              <span>3. Observed Crowd Level *</span>
            </label>

            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'Moderate', color: 'border-yellow-400 text-yellow-900 bg-yellow-50' },
                { id: 'High', color: 'border-orange-400 text-orange-900 bg-orange-50' },
                { id: 'Severe', color: 'border-red-500 text-white bg-red-600' }
              ].map(item => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setCrowdLevel(item.id)}
                  className={`py-3.5 px-2 rounded-2xl text-xs font-black transition-all border-2 text-center ${
                    crowdLevel === item.id 
                      ? `${item.color} shadow-md scale-[1.02]` 
                      : 'bg-[#f8f8f8] border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span className="block text-sm mb-0.5">
                    {item.id === 'Severe' ? '🔴' : item.id === 'High' ? '🟠' : '🟡'}
                  </span>
                  {item.id}
                </button>
              ))}
            </div>
          </div>

          {/* Optional Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600">
                Estimated Passengers Waiting (Optional)
              </label>
              <input
                type="number"
                value={passengerCount}
                onChange={(e) => setPassengerCount(e.target.value)}
                placeholder="e.g. 80"
                className="w-full px-4 py-3 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] text-xs font-bold focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600">
                Your Name / Contact (Optional)
              </label>
              <input
                type="text"
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] text-xs font-bold focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 flex items-center space-x-1">
              <FileText className="w-3.5 h-3.5 text-slate-400" />
              <span>Situation Description</span>
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the crowding situation..."
              className="w-full px-4 py-3 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] text-xs font-bold focus:outline-none"
            />
          </div>

          {/* Map Preview */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 flex items-center justify-between">
              <span>Map Preview of Stop Location</span>
              <span className="text-[11px] text-[#292928] font-bold">Lat: {currentStop.lat}, Lng: {currentStop.lng}</span>
            </label>
            <MapView 
              center={[currentStop.lat, currentStop.lng]}
              zoom={15}
              height="180px"
              stops={[currentStop]}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 px-6 rounded-2xl bg-[#292928] hover:bg-black text-[#c3f832] font-black text-base transition-all shadow-xl flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <span>Submitting Report...</span>
            ) : (
              <>
                <CheckCircle className="w-5 h-5 text-[#c3f832]" />
                <span>Submit Overcrowding Report</span>
              </>
            )}
          </button>

        </form>

      </div>
    </div>
  );
};
