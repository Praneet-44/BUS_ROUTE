// Realistic Coimbatore Public Transport Geographic & Fleet Data

export const COIMBATORE_STOPS = [
  {
    id: 'STOP-01',
    name: 'Gandhipuram Bus Stand',
    code: 'GND',
    lat: 11.0168,
    lng: 76.9558,
    routes: ['21B', '1A', '4', '11'],
    passengerTraffic: 'Very High',
    shelterType: 'Major Terminal'
  },
  {
    id: 'STOP-02',
    name: 'Ukkadam Bus Stand',
    code: 'UKD',
    lat: 10.9925,
    lng: 76.9614,
    routes: ['21B', '3', '45A', '1A'],
    passengerTraffic: 'High',
    shelterType: 'Major Terminal'
  },
  {
    id: 'STOP-03',
    name: 'Singanallur Bus Stand',
    code: 'SGN',
    lat: 10.9980,
    lng: 77.0264,
    routes: ['4', '45A', '11'],
    passengerTraffic: 'High',
    shelterType: 'Major Terminal'
  },
  {
    id: 'STOP-04',
    name: 'Town Hall',
    code: 'THL',
    lat: 10.9967,
    lng: 76.9628,
    routes: ['21B', '3', '1A'],
    passengerTraffic: 'Moderate',
    shelterType: 'Covered Shelter'
  },
  {
    id: 'STOP-05',
    name: 'Peelamedu (PSG Tech)',
    code: 'PLM',
    lat: 11.0264,
    lng: 77.0035,
    routes: ['21B', '11', '4'],
    passengerTraffic: 'High',
    shelterType: 'Covered Shelter'
  },
  {
    id: 'STOP-06',
    name: 'Ganapathy Bus Stop',
    code: 'GNP',
    lat: 11.0371,
    lng: 76.9744,
    routes: ['4', '11'],
    passengerTraffic: 'Moderate',
    shelterType: 'Standard Shelter'
  },
  {
    id: 'STOP-07',
    name: 'RS Puram DB Road',
    code: 'RSP',
    lat: 11.0093,
    lng: 76.9472,
    routes: ['3', '1A'],
    passengerTraffic: 'Moderate',
    shelterType: 'Standard Shelter'
  },
  {
    id: 'STOP-08',
    name: 'Saibaba Colony',
    code: 'SBC',
    lat: 11.0248,
    lng: 76.9458,
    routes: ['4', '21B'],
    passengerTraffic: 'Moderate',
    shelterType: 'Standard Shelter'
  }
];

export const COIMBATORE_ROUTES = [
  {
    id: 'ROUTE-21B',
    number: '21B',
    name: 'Gandhipuram ↔ Ukkadam via Peelamedu',
    startPoint: 'Gandhipuram Bus Stand',
    endPoint: 'Ukkadam Bus Stand',
    activeBusesCount: 8,
    stops: ['Gandhipuram Bus Stand', 'Saibaba Colony', 'Peelamedu (PSG Tech)', 'Town Hall', 'Ukkadam Bus Stand'],
    frequencyMinutes: 10,
    status: 'ACTIVE'
  },
  {
    id: 'ROUTE-1A',
    number: '1A',
    name: 'Gandhipuram ↔ RS Puram ↔ Ukkadam',
    startPoint: 'Gandhipuram Bus Stand',
    endPoint: 'Ukkadam Bus Stand',
    activeBusesCount: 6,
    stops: ['Gandhipuram Bus Stand', 'RS Puram DB Road', 'Town Hall', 'Ukkadam Bus Stand'],
    frequencyMinutes: 12,
    status: 'ACTIVE'
  },
  {
    id: 'ROUTE-4',
    number: '4',
    name: 'Ganapathy ↔ Singanallur',
    startPoint: 'Ganapathy Bus Stop',
    endPoint: 'Singanallur Bus Stand',
    activeBusesCount: 7,
    stops: ['Ganapathy Bus Stop', 'Gandhipuram Bus Stand', 'Peelamedu (PSG Tech)', 'Singanallur Bus Stand'],
    frequencyMinutes: 15,
    status: 'ACTIVE'
  },
  {
    id: 'ROUTE-3',
    number: '3',
    name: 'Ukkadam ↔ RS Puram Circuit',
    startPoint: 'Ukkadam Bus Stand',
    endPoint: 'Town Hall',
    activeBusesCount: 5,
    stops: ['Ukkadam Bus Stand', 'Town Hall', 'RS Puram DB Road'],
    frequencyMinutes: 15,
    status: 'ACTIVE'
  }
];

export const COIMBATORE_DEPOTS = [
  { id: 'DEPOT-GND', name: 'Gandhipuram Central Depot', lat: 11.0180, lng: 76.9580, totalSpare: 3 },
  { id: 'DEPOT-UKD', name: 'Ukkadam South Depot', lat: 10.9900, lng: 76.9590, totalSpare: 2 },
  { id: 'DEPOT-SGN', name: 'Singanallur East Depot', lat: 10.9950, lng: 77.0290, totalSpare: 2 }
];

export const INITIAL_BUSES = [
  {
    id: 'BUS-101',
    busNumber: 'TN-38-N101',
    capacity: 54,
    busType: 'Standard Low-Floor Transit',
    depot: 'Gandhipuram Central Depot',
    depotId: 'DEPOT-GND',
    status: 'AVAILABLE', // AVAILABLE, DISPATCHED, IN_SERVICE, MAINTENANCE, OFFLINE
    assignedRoute: '21B',
    lat: 11.0175,
    lng: 76.9570,
    driverName: 'M. Shanmugam',
    conductorName: 'R. Periasamy',
    fuelLevelPercent: 88,
    speedKmh: 0
  },
  {
    id: 'BUS-102',
    busNumber: 'TN-38-N102',
    capacity: 60,
    busType: 'Express Deluxe',
    depot: 'Ukkadam South Depot',
    depotId: 'DEPOT-UKD',
    status: 'IN_SERVICE',
    assignedRoute: '21B',
    lat: 11.0050,
    lng: 76.9600,
    driverName: 'K. Rajesh',
    conductorName: 'S. Murugan (Bus 21B-07)',
    fuelLevelPercent: 72,
    speedKmh: 32
  },
  {
    id: 'BUS-103',
    busNumber: 'TN-38-N103',
    capacity: 54,
    busType: 'Standard Low-Floor Transit',
    depot: 'Ukkadam South Depot',
    depotId: 'DEPOT-UKD',
    status: 'AVAILABLE',
    assignedRoute: '1A',
    lat: 10.9910,
    lng: 76.9600,
    driverName: 'A. Velu',
    conductorName: 'P. Kumar',
    fuelLevelPercent: 95,
    speedKmh: 0
  },
  {
    id: 'BUS-104',
    busNumber: 'TN-38-N104',
    capacity: 54,
    busType: 'Standard Low-Floor Transit',
    depot: 'Singanallur East Depot',
    depotId: 'DEPOT-SGN',
    status: 'AVAILABLE',
    assignedRoute: '4',
    lat: 10.9960,
    lng: 77.0280,
    driverName: 'C. Durai',
    conductorName: 'G. Selvam',
    fuelLevelPercent: 84,
    speedKmh: 0
  },
  {
    id: 'BUS-105',
    busNumber: 'TN-38-N105',
    capacity: 60,
    busType: 'Electric Transit Bus',
    depot: 'Gandhipuram Central Depot',
    depotId: 'DEPOT-GND',
    status: 'DISPATCHED',
    assignedRoute: '21B',
    lat: 11.0220,
    lng: 76.9850,
    driverName: 'S. Sundaram',
    conductorName: 'N. Balan',
    fuelLevelPercent: 91,
    speedKmh: 28,
    dispatchedToStop: 'Peelamedu (PSG Tech)',
    dispatchedForIncident: 'INC-CBE-00120'
  },
  {
    id: 'BUS-106',
    busNumber: 'TN-38-N106',
    capacity: 54,
    busType: 'Standard Low-Floor Transit',
    depot: 'Gandhipuram Central Depot',
    depotId: 'DEPOT-GND',
    status: 'MAINTENANCE',
    assignedRoute: 'Unassigned',
    lat: 11.0185,
    lng: 76.9585,
    driverName: 'N/A',
    conductorName: 'N/A',
    fuelLevelPercent: 40,
    speedKmh: 0
  },
  {
    id: 'BUS-107',
    busNumber: 'TN-38-N107',
    capacity: 54,
    busType: 'Standard Low-Floor Transit',
    depot: 'Ukkadam South Depot',
    depotId: 'DEPOT-UKD',
    status: 'AVAILABLE',
    assignedRoute: '3',
    lat: 10.9915,
    lng: 76.9595,
    driverName: 'V. Anand',
    conductorName: 'D. Stalin',
    fuelLevelPercent: 78,
    speedKmh: 0
  },
  {
    id: 'BUS-108',
    busNumber: 'TN-38-N108',
    capacity: 60,
    busType: 'Electric Transit Bus',
    depot: 'Singanallur East Depot',
    depotId: 'DEPOT-SGN',
    status: 'AVAILABLE',
    assignedRoute: '45A',
    lat: 10.9955,
    lng: 77.0285,
    driverName: 'T. Prabhu',
    conductorName: 'M. Karthik',
    fuelLevelPercent: 92,
    speedKmh: 0
  }
];

export const INITIAL_INCIDENTS = [
  {
    id: 'INC-CBE-00124',
    stopId: 'STOP-01',
    stopName: 'Gandhipuram Bus Stand',
    routeId: 'ROUTE-21B',
    routeNumber: '21B',
    reportedCrowd: 'Severe',
    passengerCountEstimate: 95,
    reporterName: 'Kavitha R.',
    reporterPhone: '+91 98421 *****',
    description: 'Over 90+ passengers stranded at Stand 3 during morning rush hour. 2 buses passed without stopping due to heavy load.',
    photoUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800',
    lat: 11.0168,
    lng: 76.9558,
    status: 'VERIFIED', // REPORTED, WAITING_FOR_VERIFICATION, VERIFIED, OFFICER_ALERTED, BUS_DISPATCHED, RESOLVED, REJECTED
    createdAt: '2026-08-13T08:25:00Z',
    verifiedAt: '2026-08-13T08:28:00Z',
    verifiedByConductor: 'S. Murugan (Bus 21B-07)',
    verificationRemarks: 'Confirmed severe congestion. More than 80+ passengers waiting for 21B.',
    dispatchedBusNumber: null,
    dispatchedAt: null
  },
  {
    id: 'INC-CBE-00125',
    stopId: 'STOP-02',
    stopName: 'Ukkadam Bus Stand',
    routeId: 'ROUTE-1A',
    routeNumber: '1A',
    reportedCrowd: 'High',
    passengerCountEstimate: 60,
    reporterName: 'Arun Kumar',
    reporterPhone: '+91 97904 *****',
    description: 'Crowd building up near Platform 2.',
    photoUrl: null,
    lat: 10.9925,
    lng: 76.9614,
    status: 'WAITING_FOR_VERIFICATION',
    createdAt: '2026-08-13T08:31:00Z',
    verifiedAt: null,
    verifiedByConductor: null,
    verificationRemarks: null,
    dispatchedBusNumber: null,
    dispatchedAt: null
  },
  {
    id: 'INC-CBE-00120',
    stopId: 'STOP-05',
    stopName: 'Peelamedu (PSG Tech)',
    routeId: 'ROUTE-21B',
    routeNumber: '21B',
    reportedCrowd: 'Severe',
    passengerCountEstimate: 85,
    reporterName: 'Sanjay V.',
    reporterPhone: '+91 94432 *****',
    description: 'College student peak rush.',
    photoUrl: null,
    lat: 11.0264,
    lng: 77.0035,
    status: 'BUS_DISPATCHED',
    createdAt: '2026-08-13T08:10:00Z',
    verifiedAt: '2026-08-13T08:13:00Z',
    verifiedByConductor: 'P. Kumar (Bus 21B-04)',
    verificationRemarks: 'Heavy student crowd verified.',
    dispatchedBusNumber: 'TN-38-N105',
    dispatchedAt: '2026-08-13T08:16:00Z'
  },
  {
    id: 'INC-CBE-00118',
    stopId: 'STOP-03',
    stopName: 'Singanallur Bus Stand',
    routeId: 'ROUTE-4',
    routeNumber: '4',
    reportedCrowd: 'Moderate',
    passengerCountEstimate: 35,
    reporterName: 'Deepa M.',
    reporterPhone: '+91 99523 *****',
    description: 'Normal evening congestion cleared.',
    photoUrl: null,
    lat: 10.9980,
    lng: 77.0264,
    status: 'RESOLVED',
    createdAt: '2026-08-13T07:45:00Z',
    verifiedAt: '2026-08-13T07:48:00Z',
    verifiedByConductor: 'G. Selvam',
    verificationRemarks: 'Spare bus handled crowd efficiently.',
    dispatchedBusNumber: 'TN-38-N104',
    dispatchedAt: '2026-08-13T07:50:00Z'
  }
];

export const HISTORICAL_ANALYTICS = {
  incidentsByStop: [
    { stop: 'Gandhipuram', count: 126 },
    { stop: 'Ukkadam', count: 94 },
    { stop: 'Singanallur', count: 83 },
    { stop: 'Town Hall', count: 71 },
    { stop: 'Peelamedu', count: 64 },
    { stop: 'Ganapathy', count: 42 }
  ],
  hourlyCrowdTrend: [
    { hour: '06:00 AM', incidents: 2, avgWaitMin: 4 },
    { hour: '07:00 AM', incidents: 8, avgWaitMin: 9 },
    { hour: '08:00 AM', incidents: 24, avgWaitMin: 18 },
    { hour: '09:00 AM', incidents: 31, avgWaitMin: 22 },
    { hour: '10:00 AM', incidents: 14, avgWaitMin: 12 },
    { hour: '11:00 AM', incidents: 6, avgWaitMin: 6 },
    { hour: '12:00 PM', incidents: 5, avgWaitMin: 5 },
    { hour: '05:00 PM', incidents: 22, avgWaitMin: 16 },
    { hour: '06:00 PM', incidents: 29, avgWaitMin: 21 },
    { hour: '07:00 PM', incidents: 18, avgWaitMin: 14 }
  ],
  dispatchPerformance: [
    { metric: 'Avg Verification Time', value: '2.8 mins' },
    { metric: 'Avg Dispatch Decision', value: '3.4 mins' },
    { metric: 'Avg Bus En-route Arrival', value: '8.2 mins' },
    { metric: 'Resolution Rate', value: '94.2%' },
    { metric: 'False Alarm Rate', value: '4.8%' }
  ]
};
