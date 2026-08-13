import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

export const MapView = ({ 
  incidents = [], 
  buses = [], 
  stops = [], 
  onSelectIncident, 
  onSelectBus, 
  onSelectStop,
  center = [11.0168, 76.9558], 
  zoom = 13,
  height = '100%' 
}) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);
  const polylineLayerRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: center,
        zoom: zoom,
        zoomControl: false
      });

      // CartoDB Voyager Light Map Tiles (Matching Screenshot Aesthetic!)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
      }).addTo(map);

      L.control.zoom({ position: 'topright' }).addTo(map);

      polylineLayerRef.current = L.layerGroup().addTo(map);
      markersLayerRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
    } else {
      mapInstanceRef.current.setView(center, zoom);
    }
  }, [center, zoom]);

  // Render Markers & Trajectory Dashed Lines
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    const polylineLayer = polylineLayerRef.current;
    if (!map || !markersLayer || !polylineLayer) return;

    markersLayer.clearLayers();
    polylineLayer.clearLayers();

    // Draw Dashed Route Trajectory Polyline (Matching Stockholm Dashed Trajectory in Screenshot!)
    if (stops.length > 1) {
      const stopCoords = stops.map(s => [s.lat, s.lng]);
      L.polyline(stopCoords, {
        color: '#292928',
        weight: 3,
        dashArray: '6, 8',
        opacity: 0.85
      }).addTo(polylineLayer);
    }

    // 1. Render Bus Stops
    stops.forEach((stop) => {
      const stopHtml = `
        <div class="w-7 h-7 rounded-full bg-[#292928] border-2 border-white text-white flex items-center justify-center shadow-lg text-[11px] font-extrabold">
          📍
        </div>
      `;
      const icon = L.divIcon({
        html: stopHtml,
        className: 'custom-leaflet-icon',
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      const marker = L.marker([stop.lat, stop.lng], { icon }).addTo(markersLayer);
      marker.bindPopup(`
        <div class="p-2 space-y-1">
          <div class="font-extrabold text-xs text-[#292928]">${stop.name}</div>
          <div class="text-[11px] text-slate-600">Code: ${stop.code} | Traffic: ${stop.passengerTraffic}</div>
          <div class="text-[10px] text-slate-500 font-semibold">Routes: ${stop.routes.join(', ')}</div>
        </div>
      `);
      if (onSelectStop) {
        marker.on('click', () => onSelectStop(stop));
      }
    });

    // 2. Render Active Incidents
    incidents.forEach((inc) => {
      let colorBg = 'bg-[#c3f832] text-[#292928] border-[#292928]';
      let pinSymbol = '🟡';

      if (inc.status === 'RESOLVED') {
        colorBg = 'bg-emerald-500 text-white border-emerald-700';
        pinSymbol = '🟢';
      } else if (inc.reportedCrowd === 'Severe') {
        colorBg = 'bg-red-600 text-white border-white pulse-marker-severe';
        pinSymbol = '🔴';
      } else if (inc.reportedCrowd === 'High') {
        colorBg = 'bg-orange-500 text-white border-white';
        pinSymbol = '🟠';
      }

      const incHtml = `
        <div class="w-9 h-9 rounded-full ${colorBg} flex items-center justify-center shadow-xl border-2 font-black text-xs cursor-pointer">
          ${pinSymbol}
        </div>
      `;
      const icon = L.divIcon({
        html: incHtml,
        className: 'custom-leaflet-icon',
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });

      const marker = L.marker([inc.lat, inc.lng], { icon }).addTo(markersLayer);
      marker.bindPopup(`
        <div class="p-2 space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-xs text-[#292928]">${inc.id}</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#c3f832] text-[#292928]">
              ${inc.status.replace(/_/g, ' ')}
            </span>
          </div>
          <div class="text-xs font-bold text-[#292928]">${inc.stopName} (Route ${inc.routeNumber})</div>
          <div class="text-[11px] text-slate-600">Crowd Level: <strong class="text-red-600">${inc.reportedCrowd}</strong> (~${inc.passengerCountEstimate} people)</div>
          ${inc.verifiedByConductor ? `<div class="text-[10px] text-emerald-700 font-bold">Verified by: ${inc.verifiedByConductor}</div>` : ''}
          ${inc.dispatchedBusNumber ? `<div class="text-[10px] text-blue-700 font-bold">Dispatched: ${inc.dispatchedBusNumber}</div>` : ''}
        </div>
      `);
      if (onSelectIncident) {
        marker.on('click', () => onSelectIncident(inc));
      }
    });

    // 3. Render Bus Fleet
    buses.forEach((bus) => {
      let busBg = 'bg-[#292928] text-[#c3f832] border-[#c3f832]';
      let iconSymbol = '🚌';

      if (bus.status === 'AVAILABLE') {
        busBg = 'bg-[#c3f832] text-[#292928] border-[#292928]';
        iconSymbol = '🚌';
      } else if (bus.status === 'DISPATCHED') {
        busBg = 'bg-[#292928] text-[#c3f832] border-[#c3f832] animate-bounce';
        iconSymbol = '🚨';
      } else if (bus.status === 'IN_SERVICE') {
        busBg = 'bg-[#292928] text-white border-slate-400';
      } else if (bus.status === 'MAINTENANCE') {
        busBg = 'bg-gray-300 text-gray-700 border-gray-400';
        iconSymbol = '🔧';
      }

      const busHtml = `
        <div class="w-8 h-8 rounded-xl ${busBg} flex items-center justify-center border-2 shadow-xl text-xs font-bold">
          ${iconSymbol}
        </div>
      `;
      const icon = L.divIcon({
        html: busHtml,
        className: 'custom-leaflet-icon',
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker([bus.lat, bus.lng], { icon }).addTo(markersLayer);
      marker.bindPopup(`
        <div class="p-2 space-y-1">
          <div class="font-extrabold text-xs text-[#292928]">${bus.busNumber} (${bus.busType})</div>
          <div class="text-[11px] text-slate-600">Status: <span class="font-bold text-[#292928] bg-[#c3f832] px-1.5 py-0.5 rounded">${bus.status}</span></div>
          <div class="text-[10px] text-slate-500">Depot: ${bus.depot} | Route: ${bus.assignedRoute}</div>
          <div class="text-[10px] text-slate-500">Driver: ${bus.driverName}</div>
          ${bus.dispatchedToStop ? `<div class="text-[10px] text-blue-700 font-bold">Target: ${bus.dispatchedToStop}</div>` : ''}
        </div>
      `);
      if (onSelectBus) {
        marker.on('click', () => onSelectBus(bus));
      }
    });

  }, [incidents, buses, stops, onSelectIncident, onSelectBus, onSelectStop]);

  return (
    <div className="relative w-full rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-white" style={{ height }}>
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
};
