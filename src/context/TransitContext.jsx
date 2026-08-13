import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  COIMBATORE_STOPS, 
  COIMBATORE_ROUTES, 
  COIMBATORE_DEPOTS, 
  INITIAL_BUSES, 
  INITIAL_INCIDENTS,
  HISTORICAL_ANALYTICS 
} from '../data/coimbatoreData';
import { updateRealtimeStateTick } from '../services/realtimeSimulator';

const TransitContext = createContext();

export const TransitProvider = ({ children }) => {
  const [userRole, setUserRole] = useState('LANDING'); // 'LANDING', 'PASSENGER', 'CONDUCTOR', 'OFFICER', 'ADMIN'
  const [currentView, setCurrentView] = useState('dashboard');
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('cbe_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [incidents, setIncidents] = useState(() => {
    const saved = localStorage.getItem('cbe_incidents');
    return saved ? JSON.parse(saved) : INITIAL_INCIDENTS;
  });
  const [buses, setBuses] = useState(() => {
    const saved = localStorage.getItem('cbe_buses');
    return saved ? JSON.parse(saved) : INITIAL_BUSES;
  });
  const [stops] = useState(COIMBATORE_STOPS);
  const [routes] = useState(COIMBATORE_ROUTES);
  const [depots] = useState(COIMBATORE_DEPOTS);
  const [activeIncidentId, setActiveIncidentId] = useState('INC-CBE-00124');
  const [toastNotification, setToastNotification] = useState(null);

  // V2 Real-Time GPS Simulation Engine State
  const [isRealtimeSimActive, setIsRealtimeSimActive] = useState(true);
  const [realtimeLogs, setRealtimeLogs] = useState([
    { id: 1, time: new Date().toLocaleTimeString(), text: '🟢 V2 Real-Time GPS Simulation Engine Online' },
    { id: 2, time: new Date().toLocaleTimeString(), text: '📡 Connected to Coimbatore TNSTC Fleet Telemetry' }
  ]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('cbe_incidents', JSON.stringify(incidents));
  }, [incidents]);

  useEffect(() => {
    localStorage.setItem('cbe_buses', JSON.stringify(buses));
  }, [buses]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('cbe_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('cbe_current_user');
    }
  }, [currentUser]);

  // V2 Real-Time Interval Loop (Ticks every 2.5 seconds)
  useEffect(() => {
    if (!isRealtimeSimActive) return;

    const interval = setInterval(() => {
      setBuses((prevBuses) => {
        const { updatedBuses, updatedIncidents, logs } = updateRealtimeStateTick(prevBuses, incidents, stops);
        
        if (updatedIncidents && updatedIncidents !== incidents) {
          setIncidents(updatedIncidents);
        }

        if (logs && logs.length > 0) {
          logs.forEach(logText => {
            showToast('Real-Time Event', logText, 'success');
            setRealtimeLogs(prev => [{ id: Date.now(), time: new Date().toLocaleTimeString(), text: logText }, ...prev.slice(0, 15)]);
          });
        }

        return updatedBuses;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [isRealtimeSimActive, incidents, stops]);

  const showToast = (title, message, type = 'info') => {
    setToastNotification({ title, message, type, id: Date.now() });
    setTimeout(() => setToastNotification(null), 5000);
  };

  const toggleRealtimeSim = () => {
    setIsRealtimeSimActive(prev => !prev);
    showToast('V2 Simulator', !isRealtimeSimActive ? 'Real-time GPS simulation activated.' : 'Real-time GPS simulation paused.', 'info');
  };

  // Auth Handlers
  const loginUser = (role, userData) => {
    const userObj = {
      role,
      name: userData.name || 'User',
      badge: userData.badge || 'Verified Account',
      identifier: userData.identifier || 'user@tnstc.cbe',
      assignedBus: userData.assignedBus || null,
      loginTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setCurrentUser(userObj);
    setUserRole(role);
    setCurrentView('dashboard');
    showToast('Authentication Successful', `Welcome, ${userObj.name}! Signed into ${role} Portal.`, 'success');
  };

  const logoutUser = () => {
    const name = currentUser?.name || 'User';
    setCurrentUser(null);
    setUserRole('LANDING');
    setCurrentView('dashboard');
    showToast('Signed Out', `${name} signed out of portal session.`, 'info');
  };

  // Passenger: Submit Overcrowding Report
  const submitIncidentReport = (reportData) => {
    const nextIncId = `INC-CBE-${String(Math.floor(100000 + Math.random() * 900000)).slice(0, 5)}`;
    const stopObj = stops.find(s => s.id === reportData.stopId || s.name === reportData.stopName) || stops[0];
    
    const newIncident = {
      id: nextIncId,
      stopId: stopObj.id,
      stopName: stopObj.name,
      routeId: reportData.routeId || 'ROUTE-21B',
      routeNumber: reportData.routeNumber || '21B',
      reportedCrowd: reportData.reportedCrowd || 'Severe',
      passengerCountEstimate: Number(reportData.passengerCountEstimate) || 50,
      reporterName: reportData.reporterName || currentUser?.name || 'Anonymous Passenger',
      reporterPhone: reportData.reporterPhone || '+91 98*** *****',
      description: reportData.description || 'Passenger reported severe overcrowding.',
      photoUrl: reportData.photoUrl || null,
      lat: stopObj.lat,
      lng: stopObj.lng,
      status: 'WAITING_FOR_VERIFICATION',
      createdAt: new Date().toISOString(),
      verifiedAt: null,
      verifiedByConductor: null,
      verificationRemarks: null,
      dispatchedBusNumber: null,
      dispatchedAt: null
    };

    setIncidents(prev => [newIncident, ...prev]);
    setActiveIncidentId(nextIncId);
    showToast('Report Submitted', `Incident ${nextIncId} created. Sent to conductor for verification.`, 'warning');
    
    // Add real-time telemetry log
    setRealtimeLogs(prev => [
      { id: Date.now(), time: new Date().toLocaleTimeString(), text: `⚠️ NEW REPORT: Overcrowding at ${stopObj.name} (Route ${reportData.routeNumber})` },
      ...prev.slice(0, 15)
    ]);

    return newIncident;
  };

  // Conductor: Verify Overcrowding Report
  const verifyIncident = (incidentId, verificationData) => {
    const { isConfirmed, actualCrowd, passengerEstimate, remarks, conductorName } = verificationData;
    const nowIso = new Date().toISOString();

    setIncidents(prev => prev.map(inc => {
      if (inc.id === incidentId) {
        if (!isConfirmed || actualCrowd === 'Normal') {
          return {
            ...inc,
            status: 'REJECTED',
            verifiedAt: nowIso,
            verifiedByConductor: conductorName || currentUser?.name || 'Conductor S. Murugan',
            verificationRemarks: remarks || 'Conductor verified normal passenger load. Report rejected.'
          };
        }
        return {
          ...inc,
          status: 'VERIFIED',
          reportedCrowd: actualCrowd || inc.reportedCrowd,
          passengerCountEstimate: passengerEstimate ? Number(passengerEstimate) : inc.passengerCountEstimate,
          verifiedAt: nowIso,
          verifiedByConductor: conductorName || currentUser?.name || 'Conductor S. Murugan (Bus 21B-07)',
          verificationRemarks: remarks || 'Confirmed overcrowding at stop.'
        };
      }
      return inc;
    }));

    if (isConfirmed && actualCrowd !== 'Normal') {
      showToast('⚠️ Overcrowding Verified', `Incident ${incidentId} verified. Transport Officer alerted!`, 'danger');
      setRealtimeLogs(prev => [
        { id: Date.now(), time: new Date().toLocaleTimeString(), text: `🔴 VERIFIED ALERT: Incident ${incidentId} confirmed SEVERE by Conductor.` },
        ...prev.slice(0, 15)
      ]);
    } else {
      showToast('Report Closed', `Incident ${incidentId} marked as Normal/Rejected by conductor.`, 'info');
    }
  };

  // Transport Officer: Dispatch Spare Bus
  const dispatchSpareBus = (incidentId, busId) => {
    const bus = buses.find(b => b.id === busId);
    const incident = incidents.find(i => i.id === incidentId);
    if (!bus || !incident) return;

    const nowIso = new Date().toISOString();

    setBuses(prev => prev.map(b => {
      if (b.id === busId) {
        return {
          ...b,
          status: 'DISPATCHED',
          dispatchedToStop: incident.stopName,
          dispatchedForIncident: incidentId
        };
      }
      return b;
    }));

    setIncidents(prev => prev.map(i => {
      if (i.id === incidentId) {
        return {
          ...i,
          status: 'BUS_DISPATCHED',
          dispatchedBusNumber: bus.busNumber,
          dispatchedAt: nowIso
        };
      }
      return i;
    }));

    showToast('🚌 Spare Bus Dispatched!', `Bus ${bus.busNumber} dispatched to ${incident.stopName} for ${incidentId}.`, 'success');
    
    setRealtimeLogs(prev => [
      { id: Date.now(), time: new Date().toLocaleTimeString(), text: `🚨 EMERGENCY DISPATCH: Bus ${bus.busNumber} authorized & en route to ${incident.stopName}.` },
      ...prev.slice(0, 15)
    ]);
  };

  // Mark Incident Resolved
  const resolveIncident = (incidentId) => {
    const incident = incidents.find(i => i.id === incidentId);
    
    setIncidents(prev => prev.map(i => {
      if (i.id === incidentId) {
        return { ...i, status: 'RESOLVED' };
      }
      return i;
    }));

    if (incident?.dispatchedBusNumber) {
      setBuses(prev => prev.map(b => {
        if (b.busNumber === incident.dispatchedBusNumber) {
          return { ...b, status: 'IN_SERVICE' };
        }
        return b;
      }));
    }

    showToast('Incident Resolved', `Incident ${incidentId} has been successfully resolved.`, 'success');
  };

  const addBus = (busData) => {
    const newBus = {
      id: `BUS-${Date.now()}`,
      busNumber: busData.busNumber,
      capacity: Number(busData.capacity) || 54,
      busType: busData.busType || 'Standard Low-Floor Transit',
      depot: busData.depot || 'Gandhipuram Central Depot',
      status: busData.status || 'AVAILABLE',
      assignedRoute: busData.assignedRoute || '21B',
      lat: 11.0175,
      lng: 76.9570,
      driverName: busData.driverName || 'Assigned Driver',
      conductorName: busData.conductorName || 'Assigned Conductor',
      fuelLevelPercent: 100,
      speedKmh: 0
    };
    setBuses(prev => [...prev, newBus]);
    showToast('Fleet Updated', `Bus ${busData.busNumber} added to fleet.`, 'success');
  };

  const updateBusStatus = (busId, newStatus) => {
    setBuses(prev => prev.map(b => b.id === busId ? { ...b, status: newStatus } : b));
    showToast('Status Updated', `Bus status changed to ${newStatus}`, 'info');
  };

  const resetPrototypeData = () => {
    localStorage.removeItem('cbe_incidents');
    localStorage.removeItem('cbe_buses');
    localStorage.removeItem('cbe_current_user');
    setIncidents(INITIAL_INCIDENTS);
    setBuses(INITIAL_BUSES);
    setCurrentUser(null);
    setUserRole('LANDING');
    showToast('Data Reset', 'Prototype state restored to default Coimbatore sample dataset.', 'info');
  };

  return (
    <TransitContext.Provider value={{
      userRole,
      setUserRole,
      currentUser,
      loginUser,
      logoutUser,
      currentView,
      setCurrentView,
      incidents,
      buses,
      stops,
      routes,
      depots,
      activeIncidentId,
      setActiveIncidentId,
      toastNotification,
      showToast,
      submitIncidentReport,
      verifyIncident,
      dispatchSpareBus,
      resolveIncident,
      addBus,
      updateBusStatus,
      resetPrototypeData,
      isRealtimeSimActive,
      toggleRealtimeSim,
      realtimeLogs,
      analytics: HISTORICAL_ANALYTICS
    }}>
      {children}
    </TransitContext.Provider>
  );
};

export const useTransit = () => useContext(TransitContext);
