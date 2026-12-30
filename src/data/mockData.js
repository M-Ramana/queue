// ── States & Districts ──────────────────────────────────────────────────────
export const states = [
  { id: 1, name: 'Tamil Nadu', districts: ['Chennai', 'Coimbatore', 'Madurai', 'Tirunelveli', 'Salem', 'Tiruchirappalli', 'Tiruppur', 'Vellore', 'Erode', 'Thoothukudi'] },
  { id: 2, name: 'Maharashtra', districts: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Solapur', 'Amravati', 'Kolhapur', 'Nanded', 'Sangli'] },
  { id: 3, name: 'Karnataka', districts: ['Bengaluru', 'Mysuru', 'Hubli', 'Mangaluru', 'Belagavi', 'Kalaburagi', 'Ballari', 'Bidar', 'Raichur', 'Vijayapura'] },
  { id: 4, name: 'Kerala', districts: ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kannur', 'Kollam', 'Palakkad', 'Alappuzha', 'Malappuram', 'Idukki'] },
  { id: 5, name: 'Andhra Pradesh', districts: ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Rajahmundry', 'Tirupati', 'Kakinada', 'Kadapa', 'Anantapur'] },
];

// ── Services (for Service-First search) ─────────────────────────────────────
export const allServices = [
  { id: 's1', name: 'Income Certificate', dept: 'Revenue', fee: 50, days: 7, icon: '📄' },
  { id: 's2', name: 'Community Certificate', dept: 'Revenue', fee: 50, days: 7, icon: '📄' },
  { id: 's3', name: 'Nativity Certificate', dept: 'Revenue', fee: 50, days: 10, icon: '📄' },
  { id: 's4', name: 'Residence Certificate', dept: 'Revenue', fee: 30, days: 5, icon: '🏠' },
  { id: 's5', name: 'Legal Heir Certificate', dept: 'Revenue', fee: 100, days: 15, icon: '⚖️' },
  { id: 's6', name: 'Patta Transfer', dept: 'Land Records', fee: 200, days: 30, icon: '🌾' },
  { id: 's7', name: 'Fresh Passport', dept: 'Passport', fee: 1500, days: 45, icon: '🛂' },
  { id: 's8', name: 'Passport Renewal', dept: 'Passport', fee: 1500, days: 30, icon: '🛂' },
  { id: 's9', name: 'Tatkal Passport', dept: 'Passport', fee: 3000, days: 7, icon: '⚡' },
  { id: 's10', name: 'Driving License', dept: 'RTO', fee: 800, days: 30, icon: '🚗' },
  { id: 's11', name: "Learner's License", dept: 'RTO', fee: 200, days: 1, icon: '🚗' },
  { id: 's12', name: 'RC Transfer', dept: 'RTO', fee: 1000, days: 15, icon: '📋' },
  { id: 's13', name: 'Vehicle Registration', dept: 'RTO', fee: 2000, days: 7, icon: '🚗' },
  { id: 's14', name: 'Birth Certificate', dept: 'Civil', fee: 30, days: 7, icon: '👶' },
  { id: 's15', name: 'Death Certificate', dept: 'Civil', fee: 30, days: 7, icon: '📜' },
  { id: 's16', name: 'Marriage Certificate', dept: 'Civil', fee: 100, days: 10, icon: '💍' },
  { id: 's17', name: 'Business Registration', dept: 'Commerce', fee: 500, days: 14, icon: '🏢' },
  { id: 's18', name: 'Land Survey', dept: 'Land Records', fee: 500, days: 21, icon: '📐' },
];

// ── Government Offices ────────────────────────────────────────────────────────
export const offices = [
  {
    id: 'o1',
    name: 'Tirunelveli Collectorate',
    type: 'District Collectorate',
    district: 'Tirunelveli',
    state: 'Tamil Nadu',
    address: 'Collectorate Campus, Tirunelveli - 627001',
    phone: '+91-462-2334455',
    email: 'collector.tvl@tn.gov.in',
    workingHours: '10:00 AM – 5:30 PM',
    workingDays: 'Mon – Fri',
    currentQueue: 47,
    todayVisitors: 312,
    avgWaitMinutes: 25,
    rating: 4.2,
    status: 'moderate', // green | moderate | heavy
    lat: 8.7139, lng: 77.7567,
    image: 'collectorate',
    departments: ['d1', 'd2', 'd3', 'd4'],
    services: ['s1', 's2', 's3', 's4', 's5', 's6'],
    counters: 6,
  },
  {
    id: 'o2',
    name: 'Tirunelveli Passport Seva Kendra',
    type: 'Passport Office',
    district: 'Tirunelveli',
    state: 'Tamil Nadu',
    address: 'No. 15, NGO Colony, Tirunelveli - 627007',
    phone: '+91-462-2556677',
    email: 'psk.tvl@passportindia.gov.in',
    workingHours: '9:00 AM – 6:00 PM',
    workingDays: 'Mon – Sat',
    currentQueue: 12,
    todayVisitors: 189,
    avgWaitMinutes: 15,
    rating: 4.6,
    status: 'green',
    lat: 8.7210, lng: 77.7430,
    image: 'passport',
    departments: ['d5'],
    services: ['s7', 's8', 's9'],
    counters: 4,
  },
  {
    id: 'o3',
    name: 'Tirunelveli RTO Office',
    type: 'Regional Transport Office',
    district: 'Tirunelveli',
    state: 'Tamil Nadu',
    address: 'Bye-Pass Road, Tirunelveli - 627002',
    phone: '+91-462-2334789',
    email: 'rto.tvl@tn.gov.in',
    workingHours: '9:30 AM – 5:00 PM',
    workingDays: 'Mon – Sat',
    currentQueue: 73,
    todayVisitors: 445,
    avgWaitMinutes: 65,
    rating: 3.8,
    status: 'heavy',
    lat: 8.7050, lng: 77.7680,
    image: 'rto',
    departments: ['d6'],
    services: ['s10', 's11', 's12', 's13'],
    counters: 8,
  },
  {
    id: 'o4',
    name: 'Chennai Greater Municipal Corporation',
    type: 'Municipal Corporation',
    district: 'Chennai',
    state: 'Tamil Nadu',
    address: 'Ripon Building, Park Town, Chennai - 600003',
    phone: '+91-44-25384510',
    email: 'commissioner@chennaicorporation.gov.in',
    workingHours: '10:00 AM – 5:30 PM',
    workingDays: 'Mon – Fri',
    currentQueue: 28,
    todayVisitors: 520,
    avgWaitMinutes: 20,
    rating: 4.0,
    status: 'green',
    lat: 13.0827, lng: 80.2707,
    image: 'municipality',
    departments: ['d7', 'd8'],
    services: ['s14', 's15', 's16'],
    counters: 10,
  },
  {
    id: 'o5',
    name: 'Coimbatore District Collectorate',
    type: 'District Collectorate',
    district: 'Coimbatore',
    state: 'Tamil Nadu',
    address: 'Race Course Road, Coimbatore - 641018',
    phone: '+91-422-2301520',
    email: 'collector.cbe@tn.gov.in',
    workingHours: '10:00 AM – 5:30 PM',
    workingDays: 'Mon – Fri',
    currentQueue: 55,
    todayVisitors: 378,
    avgWaitMinutes: 40,
    rating: 4.1,
    status: 'moderate',
    lat: 11.0168, lng: 76.9558,
    image: 'collectorate',
    departments: ['d1', 'd2', 'd3'],
    services: ['s1', 's2', 's3', 's4', 's5'],
    counters: 6,
  },
];

// ── Departments ──────────────────────────────────────────────────────────────
export const departments = [
  { id: 'd1', name: 'Revenue Department', icon: '📋', color: '#1a56db', officeId: 'o1', services: ['s1','s2','s3','s4','s5'] },
  { id: 'd2', name: 'Land Records', icon: '🌾', color: '#06D6A0', officeId: 'o1', services: ['s6','s18'] },
  { id: 'd3', name: 'Social Welfare', icon: '🤝', color: '#7B2FBE', officeId: 'o1', services: [] },
  { id: 'd4', name: 'Certificate Department', icon: '📜', color: '#FF6B35', officeId: 'o1', services: ['s1','s2'] },
  { id: 'd5', name: 'Passport Services', icon: '🛂', color: '#1a56db', officeId: 'o2', services: ['s7','s8','s9'] },
  { id: 'd6', name: 'Transport Services', icon: '🚗', color: '#FFD60A', officeId: 'o3', services: ['s10','s11','s12','s13'] },
  { id: 'd7', name: 'Civil Registration', icon: '📝', color: '#06D6A0', officeId: 'o4', services: ['s14','s15','s16'] },
  { id: 'd8', name: 'Trade License', icon: '🏢', color: '#EF233C', officeId: 'o4', services: ['s17'] },
];

// ── Appointments (citizen) ───────────────────────────────────────────────────
export const myAppointments = [
  {
    id: 'apt001',
    tokenNo: 'TN-2024-1542',
    service: 'Income Certificate',
    office: 'Tirunelveli Collectorate',
    department: 'Revenue Department',
    counter: 'Counter 3',
    date: '2024-08-15',
    time: '10:30 AM',
    status: 'upcoming',
    queuePosition: 4,
    estimatedWait: '20 mins',
    documents: ['Aadhar Card', 'Ration Card', 'Application Form'],
    docStatus: 'verified',
    fee: 50,
    feePaid: true,
  },
  {
    id: 'apt002',
    tokenNo: 'TN-2024-0891',
    service: 'Patta Transfer',
    office: 'Tirunelveli Collectorate',
    department: 'Land Records',
    counter: 'Counter 5',
    date: '2024-08-05',
    time: '2:00 PM',
    status: 'completed',
    queuePosition: 0,
    estimatedWait: '0 mins',
    documents: ['Title Deed', 'Aadhar Card', 'NOC'],
    docStatus: 'verified',
    fee: 200,
    feePaid: true,
  },
  {
    id: 'apt003',
    tokenNo: 'TN-2024-1105',
    service: "Learner's License",
    office: 'Tirunelveli RTO Office',
    department: 'Transport Services',
    counter: 'Counter 2',
    date: '2024-08-20',
    time: '9:30 AM',
    status: 'pending-verification',
    queuePosition: null,
    estimatedWait: null,
    documents: ['Aadhar Card', 'Age Proof', 'Medical Form'],
    docStatus: 'pending',
    fee: 200,
    feePaid: true,
  },
];

// ── Officer – Today's queue ──────────────────────────────────────────────────
export const todayQueue = [
  { token: 'TN-1538', citizen: 'Murugan K.', service: 'Income Certificate', time: '9:00 AM', status: 'completed', counter: 3 },
  { token: 'TN-1539', citizen: 'Priya S.', service: 'Community Certificate', time: '9:30 AM', status: 'completed', counter: 3 },
  { token: 'TN-1540', citizen: 'Ramesh P.', service: 'Residence Certificate', time: '10:00 AM', status: 'completed', counter: 3 },
  { token: 'TN-1541', citizen: 'Lalitha R.', service: 'Nativity Certificate', time: '10:30 AM', status: 'serving', counter: 3 },
  { token: 'TN-1542', citizen: 'Karthik B.', service: 'Income Certificate', time: '11:00 AM', status: 'waiting', counter: 3 },
  { token: 'TN-1543', citizen: 'Meena D.', service: 'Community Certificate', time: '11:30 AM', status: 'waiting', counter: 3 },
  { token: 'TN-1544', citizen: 'Vijay A.', service: 'Income Certificate', time: '12:00 PM', status: 'waiting', counter: 3 },
  { token: 'TN-1545', citizen: 'Anitha C.', service: 'Residence Certificate', time: '2:00 PM', status: 'waiting', counter: 3 },
  { token: 'TN-1546', citizen: 'Selvan M.', service: 'Nativity Certificate', time: '2:30 PM', status: 'waiting', counter: 3 },
  { token: 'TN-1547', citizen: 'Divya N.', service: 'Community Certificate', time: '3:00 PM', status: 'walk-in', counter: 3 },
];

// ── Admin – Office stats ─────────────────────────────────────────────────────
export const adminStats = {
  totalOffices: 248,
  activeOfficers: 1847,
  todayVisitors: 28456,
  pendingAppointments: 3892,
  completedServices: 24564,
  avgWaitMinutes: 28,
  peakHour: '11:00 AM – 12:00 PM',
  satisfactionScore: 4.1,
};

// ── Analytics data ───────────────────────────────────────────────────────────
export const dailyVisitorsData = [
  { day: 'Mon', visitors: 3200, online: 2100, walkin: 1100 },
  { day: 'Tue', visitors: 4100, online: 2800, walkin: 1300 },
  { day: 'Wed', visitors: 3800, online: 2500, walkin: 1300 },
  { day: 'Thu', visitors: 4500, online: 3100, walkin: 1400 },
  { day: 'Fri', visitors: 5200, online: 3800, walkin: 1400 },
  { day: 'Sat', visitors: 2900, online: 1800, walkin: 1100 },
];

export const deptWiseData = [
  { dept: 'Revenue', requests: 8500, color: '#1a56db' },
  { dept: 'RTO', requests: 6200, color: '#FF6B35' },
  { dept: 'Passport', requests: 4800, color: '#06D6A0' },
  { dept: 'Land Records', requests: 3500, color: '#7B2FBE' },
  { dept: 'Civil Reg.', requests: 2900, color: '#FFD60A' },
  { dept: 'Social Welfare', requests: 2100, color: '#EF233C' },
];

export const waitTimeData = [
  { hour: '9AM', avg: 12 }, { hour: '10AM', avg: 28 }, { hour: '11AM', avg: 45 },
  { hour: '12PM', avg: 52 }, { hour: '1PM', avg: 18 }, { hour: '2PM', avg: 35 },
  { hour: '3PM', avg: 42 }, { hour: '4PM', avg: 30 }, { hour: '5PM', avg: 15 },
];

// ── Officers (admin view) ────────────────────────────────────────────────────
export const officers = [
  { id: 'off1', name: 'V. Subramaniam', badge: 'OFC-003', office: 'Tirunelveli Collectorate', counter: 3, dept: 'Revenue', served: 38, avgTime: 8.2, rating: 4.5, status: 'active' },
  { id: 'off2', name: 'P. Kavitha', badge: 'OFC-004', office: 'Tirunelveli Collectorate', counter: 4, dept: 'Revenue', served: 31, avgTime: 9.5, rating: 4.2, status: 'active' },
  { id: 'off3', name: 'K. Anbazhagan', badge: 'OFC-007', office: 'Tirunelveli RTO', counter: 2, dept: 'Transport', served: 44, avgTime: 7.8, rating: 4.7, status: 'active' },
  { id: 'off4', name: 'M. Radha', badge: 'OFC-009', office: 'Tirunelveli RTO', counter: 1, dept: 'Transport', served: 22, avgTime: 11.2, rating: 3.9, status: 'break' },
  { id: 'off5', name: 'S. Prabhu', badge: 'OFC-012', office: 'Chennai TNMSC', counter: 5, dept: 'Civil Reg.', served: 29, avgTime: 8.9, rating: 4.3, status: 'active' },
];

// ── Notifications ────────────────────────────────────────────────────────────
export const notifications = [
  { id: 1, type: 'success', title: 'Documents Verified', message: 'Your documents for Income Certificate have been approved. Your token is now active.', time: '2 mins ago', read: false },
  { id: 2, type: 'info', title: 'Appointment Reminder', message: 'Your appointment at Tirunelveli Collectorate is in 2 hours (10:30 AM).', time: '1 hour ago', read: false },
  { id: 3, type: 'warning', title: 'Queue Update', message: 'High traffic at Tirunelveli RTO today. Consider rescheduling for tomorrow.', time: '3 hours ago', read: true },
  { id: 4, type: 'success', title: 'Service Completed', message: 'Patta Transfer request has been completed. Download your certificate.', time: '2 days ago', read: true },
];

// ── Feedback data ───────────────────────────────────────────────────────────
export const feedbackData = [
  { id: 1, citizen: 'Murugan K.', service: 'Income Certificate', office: 'Tirunelveli Collectorate', rating: 5, comment: 'Very smooth process. Got my certificate in 10 minutes.', date: '2024-08-12' },
  { id: 2, citizen: 'Priya S.', service: 'Fresh Passport', office: 'Tirunelveli PSK', rating: 4, comment: 'Good service. Minor delay at document verification counter.', date: '2024-08-11' },
  { id: 3, citizen: 'Ravi T.', service: 'Driving License', office: 'Tirunelveli RTO', rating: 3, comment: 'Long wait time. System could be improved.', date: '2024-08-10' },
  { id: 4, citizen: 'Anitha M.', service: 'Community Certificate', office: 'Coimbatore Collectorate', rating: 5, comment: 'Excellent! The online booking system saved a lot of time.', date: '2024-08-09' },
];

// ── Popular services on landing ─────────────────────────────────────────────
export const popularServices = [
  { id: 's1', name: 'Income Certificate', icon: '📄', bookings: 15420, color: '#1a56db' },
  { id: 's7', name: 'Fresh Passport', icon: '🛂', bookings: 12800, color: '#FF6B35' },
  { id: 's10', name: 'Driving License', icon: '🚗', bookings: 11200, color: '#06D6A0' },
  { id: 's14', name: 'Birth Certificate', icon: '👶', bookings: 9800, color: '#7B2FBE' },
  { id: 's2', name: 'Community Certificate', icon: '📋', bookings: 8900, color: '#FFD60A' },
  { id: 's6', name: 'Patta Transfer', icon: '🌾', bookings: 7600, color: '#EF233C' },
  { id: 's16', name: 'Marriage Certificate', icon: '💍', bookings: 6400, color: '#06D6A0' },
  { id: 's11', name: "Learner's License", icon: '🚦', bookings: 5900, color: '#1a56db' },
];

// ── Announcements ────────────────────────────────────────────────────────────
export const announcements = [
  { id: 1, title: 'New Online Payment Gateway', body: 'Pay all government fees online using UPI, Net Banking, or Cards. No more cash queues.', date: '2024-08-10', type: 'new' },
  { id: 2, title: 'Extended Working Hours on Saturdays', body: 'All offices will now operate till 4:00 PM on Saturdays starting from September 2024.', date: '2024-08-08', type: 'update' },
  { id: 3, title: 'Tatkal Passport Available at More Centers', body: 'Tatkal services now available at 15 new Passport Seva Kendras across Tamil Nadu.', date: '2024-08-05', type: 'new' },
  { id: 4, title: 'System Maintenance Notice', body: 'The portal will be under maintenance from 2:00 AM – 4:00 AM on August 18, 2024.', date: '2024-08-03', type: 'maintenance' },
];

// ── Counter live data (officer portal) ──────────────────────────────────────
export const countersLive = [
  { id: 1, number: 1, officer: 'P. Kavitha', serving: 'TN-1538', next: 'TN-1545', status: 'active', served: 31 },
  { id: 2, number: 2, officer: 'K. Jayakumar', serving: 'TN-1540', next: 'TN-1546', status: 'active', served: 28 },
  { id: 3, number: 3, officer: 'V. Subramaniam', serving: 'TN-1541', next: 'TN-1542', status: 'active', served: 38 },
  { id: 4, number: 4, officer: 'M. Radha', serving: null, next: 'TN-1547', status: 'break', served: 22 },
  { id: 5, number: 5, officer: 'S. Thirumalai', serving: 'TN-1539', next: 'TN-1543', status: 'active', served: 33 },
  { id: 6, number: 6, officer: 'R. Sundaram', serving: 'TN-1537', next: 'TN-1544', status: 'active', served: 29 },
];

// ── FAQs ─────────────────────────────────────────────────────────────────────
export const faqs = [
  { q: 'How do I book an appointment online?', a: 'Search for your service using the service search bar or browse by location. Select your office, department, service, choose a time slot, upload documents, and confirm your booking. You will receive a digital token via SMS/Email.' },
  { q: 'What documents do I need to bring to the office?', a: 'All required documents are listed on the service detail page. You must also upload digital copies during booking. Physical originals are required only for verification at the counter.' },
  { q: 'Can I reschedule or cancel my appointment?', a: 'Yes, you can reschedule or cancel up to 2 hours before your appointment time from your Citizen Dashboard under "My Appointments".' },
  { q: 'How does the live queue tracking work?', a: 'Once your token is active (after document verification), you can track the live queue on your phone. The system uses WebSocket technology for real-time updates without page refresh.' },
  { q: 'What if I arrive late for my appointment?', a: 'If you arrive late (after your scheduled token is called), you will be placed in a buffer queue. Depending on office load, you may still be served on the same day.' },
  { q: 'Is there a fee for booking an appointment?', a: 'Booking an appointment is free. Service fees (government fees) are charged based on the specific service and must be paid during the booking process.' },
];
