// Real-Time Transit Simulation Engine V2 for Coimbatore Public Transport

// Coordinates for key Coimbatore transit corridors
const ROUTE_WAYPOINTS = {
  '21B': [
    { lat: 11.0168, lng: 76.9558, stopName: 'Gandhipuram Bus Stand' },
    { lat: 11.0248, lng: 76.9458, stopName: 'Saibaba Colony' },
    { lat: 11.0264, lng: 77.0035, stopName: 'Peelamedu (PSG Tech)' },
    { lat: 10.9967, lng: 76.9628, stopName: 'Town Hall' },
    { lat: 10.9925, lng: 76.9614, stopName: 'Ukkadam Bus Stand' }
  ],
  '1A': [
    { lat: 11.0168, lng: 76.9558, stopName: 'Gandhipuram Bus Stand' },
    { lat: 11.0093, lng: 76.9472, stopName: 'RS Puram DB Road' },
    { lat: 10.9967, lng: 76.9628, stopName: 'Town Hall' },
    { lat: 10.9925, lng: 76.9614, stopName: 'Ukkadam Bus Stand' }
  ],
  '4': [
    { lat: 11.0371, lng: 76.9744, stopName: 'Ganapathy Bus Stop' },
    { lat: 11.0168, lng: 76.9558, stopName: 'Gandhipuram Bus Stand' },
    { lat: 11.0264, lng: 77.0035, stopName: 'Peelamedu (PSG Tech)' },
    { lat: 10.9980, lng: 77.0264, stopName: 'Singanallur Bus Stand' }
  ]
};

// Calculate Haversine distance in KM
export const calculateDistanceKm = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Interpolate position between two coordinates by step factor (0.0 to 1.0)
export const interpolateCoords = (start, end, factor) => {
  return {
    lat: start.lat + (end.lat - start.lat) * factor,
    lng: start.lng + (end.lng - start.lng) * factor
  };
};

/**
 * Step simulator tick:
 * - Advances in-service and dispatched buses along their route coordinates.
 * - If a DISPATCHED bus reaches within 0.15km of target stop, auto-resolves incident!
 */
export const updateRealtimeStateTick = (buses, incidents, stops, addLogMessage) => {
  let updatedIncidents = [...incidents];
  let logs = [];

  const updatedBuses = buses.map((bus) => {
    // 1. DISPATCHED Bus simulation (Moving towards emergency stop)
    if (bus.status === 'DISPATCHED' && bus.dispatchedToStop) {
      const targetStopObj = stops.find(s => s.name === bus.dispatchedToStop) || stops[0];
      const distToTarget = calculateDistanceKm(bus.lat, bus.lng, targetStopObj.lat, targetStopObj.lng);

      if (distToTarget <= 0.15) {
        // Reached destination! Mark incident resolved
        logs.push(`🚨 EMERGENCY ARRIVAL: Bus ${bus.busNumber} arrived at ${bus.dispatchedToStop}. Crowding resolved!`);
        
        updatedIncidents = updatedIncidents.map(inc => {
          if (inc.dispatchedBusNumber === bus.busNumber || inc.id === bus.dispatchedForIncident) {
            return { ...inc, status: 'RESOLVED' };
          }
          return inc;
        });

        return {
          ...bus,
          status: 'IN_SERVICE',
          speedKmh: 15,
          dispatchedToStop: null,
          dispatchedForIncident: null
        };
      }

      // Move 5% closer to target stop on each tick
      const nextPos = interpolateCoords(
        { lat: bus.lat, lng: bus.lng },
        { lat: targetStopObj.lat, lng: targetStopObj.lng },
        0.12
      );

      const currentSpeed = Math.floor(25 + Math.random() * 15);
      return {
        ...bus,
        lat: nextPos.lat,
        lng: nextPos.lng,
        speedKmh: currentSpeed
      };
    }

    // 2. IN_SERVICE Bus simulation (Cruising along route)
    if (bus.status === 'IN_SERVICE') {
      const waypoints = ROUTE_WAYPOINTS[bus.assignedRoute] || ROUTE_WAYPOINTS['21B'];
      const currentIdx = bus.currentWaypointIndex || 0;
      const targetWp = waypoints[currentIdx];

      const dist = calculateDistanceKm(bus.lat, bus.lng, targetWp.lat, targetWp.lng);

      if (dist <= 0.1) {
        // Reached current waypoint, advance to next waypoint
        const nextIdx = (currentIdx + 1) % waypoints.length;
        return {
          ...bus,
          currentWaypointIndex: nextIdx,
          speedKmh: Math.floor(10 + Math.random() * 10)
        };
      }

      const nextPos = interpolateCoords(
        { lat: bus.lat, lng: bus.lng },
        { lat: targetWp.lat, lng: targetWp.lng },
        0.08
      );

      return {
        ...bus,
        lat: nextPos.lat,
        lng: nextPos.lng,
        speedKmh: Math.floor(22 + Math.random() * 18)
      };
    }

    return bus;
  });

  return {
    updatedBuses,
    updatedIncidents,
    logs
  };
};
