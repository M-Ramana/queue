import { create } from 'zustand';

export const useAppStore = create((set, get) => ({
  // Auth
  user: null,
  role: null, // 'citizen' | 'officer' | 'admin'
  isLoggedIn: false,

  login: (role) => {
    const users = {
      citizen: { name: 'Karthik Balasubramanian', phone: '+91-9876543210', email: 'karthik.b@gmail.com', aadhar: '****-****-4521', avatar: 'KB' },
      officer: { name: 'V. Subramaniam', badge: 'OFC-003', dept: 'Revenue Department', counter: 3, office: 'Tirunelveli Collectorate', avatar: 'VS' },
      admin: { name: 'T. Krishnaswamy', designation: 'District Collector', office: 'Tirunelveli Collectorate', avatar: 'TK' },
    };
    set({ user: users[role], role, isLoggedIn: true });
  },

  logout: () => set({ user: null, role: null, isLoggedIn: false }),

  // Booking flow
  booking: {
    step: 1,
    selectedOffice: null,
    selectedDept: null,
    selectedService: null,
    selectedDate: null,
    selectedSlot: null,
    uploadedDocs: [],
  },

  setBookingStep: (step) => set((s) => ({ booking: { ...s.booking, step } })),
  setBookingField: (field, value) => set((s) => ({ booking: { ...s.booking, [field]: value } })),
  resetBooking: () => set({ booking: { step: 1, selectedOffice: null, selectedDept: null, selectedService: null, selectedDate: null, selectedSlot: null, uploadedDocs: [] } }),

  // UI
  sidebarOpen: false,
  darkMode: true,
  language: 'en',
  activePortal: 'citizen', // 'citizen' | 'officer' | 'admin'

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
  setLanguage: (lang) => set({ language: lang }),
  setActivePortal: (portal) => set({ activePortal: portal }),

  // Location (geo)
  userLocation: null,
  selectedState: null,
  selectedDistrict: null,

  setUserLocation: (loc) => set({ userLocation: loc }),
  setSelectedState: (s) => set({ selectedState: s, selectedDistrict: null }),
  setSelectedDistrict: (d) => set({ selectedDistrict: d }),

  // Notifications
  unreadCount: 2,
  markAllRead: () => set({ unreadCount: 0 }),

  // Officer: current serving
  currentToken: 'TN-1541',
  nextToken: 'TN-1542',
  callNext: () => set((s) => ({ currentToken: s.nextToken, nextToken: 'TN-1543' })),
}));
