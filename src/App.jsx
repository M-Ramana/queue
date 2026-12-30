import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Chatbot from './components/Chatbot';
import { useAppStore } from './store/useAppStore';

// Public pages
import LandingPage from './pages/LandingPage';
import OfficesPage from './pages/OfficesPage';
import OfficeDetailPage from './pages/OfficeDetailPage';
import BookingPage from './pages/BookingPage';
import LiveQueuePage from './pages/LiveQueuePage';
import DemoSelectPage from './pages/DemoSelectPage';

// Citizen pages
import CitizenDashboard from './pages/citizen/CitizenDashboard';
import CitizenAppointments from './pages/citizen/CitizenAppointments';
import CitizenNotifications from './pages/citizen/CitizenNotifications';
import CitizenFeedback from './pages/citizen/CitizenFeedback';
import CitizenTokens from './pages/citizen/CitizenTokens';
import CitizenDocuments from './pages/citizen/CitizenDocuments';
import CitizenHistory from './pages/citizen/CitizenHistory';
import CitizenComplaints from './pages/citizen/CitizenComplaints';
import CitizenProfile from './pages/citizen/CitizenProfile';
import CitizenSettings from './pages/citizen/CitizenSettings';

// Officer pages
import OfficerDashboard from './pages/officer/OfficerDashboard';
import OfficerQueue from './pages/officer/OfficerQueue';
import OfficerAppointments from './pages/officer/OfficerAppointments';
import OfficerWalkin from './pages/officer/OfficerWalkin';
import OfficerDocuments from './pages/officer/OfficerDocuments';
import OfficerCompleted from './pages/officer/OfficerCompleted';
import OfficerReports from './pages/officer/OfficerReports';
import OfficerNotifications from './pages/officer/OfficerNotifications';
import OfficerProfile from './pages/officer/OfficerProfile';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminOffices from './pages/admin/AdminOffices';
import AdminDepartments from './pages/admin/AdminDepartments';
import AdminServices from './pages/admin/AdminServices';
import AdminOfficers from './pages/admin/AdminOfficers';
import AdminCitizens from './pages/admin/AdminCitizens';
import AdminQueueMonitor from './pages/admin/AdminQueueMonitor';
import AdminReports from './pages/admin/AdminReports';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminFeedback from './pages/admin/AdminFeedback';
import AdminNotifications from './pages/admin/AdminNotifications';
import AdminSettings from './pages/admin/AdminSettings';

// Placeholder for unimplemented routes
const Placeholder = ({ title }) => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="text-center glass-card p-12">
      <div className="text-5xl mb-4">🚧</div>
      <h1 className="text-2xl font-black text-white mb-2">{title}</h1>
      <p className="text-white/50">This section is coming soon in the next sprint.</p>
    </div>
  </div>
);

// Protected route wrapper
function ProtectedRoute({ children, requiredRole }) {
  const { isLoggedIn, role } = useAppStore();
  if (!isLoggedIn) return <Navigate to="/demo-select" replace />;
  if (requiredRole && role !== requiredRole) return <Navigate to="/demo-select" replace />;
  return children;
}

// Layout with Navbar (public pages)
function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Chatbot />
    </>
  );
}

// Layout without Navbar (dashboard pages have their own sidebar)
function DashboardLayout({ children }) {
  return (
    <>
      {children}
      <Chatbot />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(15,52,96,0.95)',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(20px)',
          },
        }}
      />
      <Routes>
        {/* ── Public Routes ── */}
        <Route path="/" element={<PublicLayout><LandingPage /></PublicLayout>} />
        <Route path="/offices" element={<PublicLayout><OfficesPage /></PublicLayout>} />
        <Route path="/office/:id" element={<PublicLayout><OfficeDetailPage /></PublicLayout>} />
        <Route path="/book" element={<PublicLayout><BookingPage /></PublicLayout>} />
        <Route path="/track" element={<PublicLayout><LiveQueuePage /></PublicLayout>} />
        <Route path="/demo-select" element={<PublicLayout><DemoSelectPage /></PublicLayout>} />
        <Route path="/services" element={<PublicLayout><Placeholder title="All Government Services" /></PublicLayout>} />
        <Route path="/help" element={<PublicLayout><Placeholder title="Help Center" /></PublicLayout>} />

        {/* ── Citizen Routes ── */}
        <Route path="/citizen/dashboard" element={
          <DashboardLayout>
            <ProtectedRoute requiredRole="citizen"><CitizenDashboard /></ProtectedRoute>
          </DashboardLayout>
        } />
        <Route path="/citizen/appointments" element={
          <DashboardLayout>
            <ProtectedRoute requiredRole="citizen"><CitizenAppointments /></ProtectedRoute>
          </DashboardLayout>
        } />
        <Route path="/citizen/notifications" element={
          <DashboardLayout>
            <ProtectedRoute requiredRole="citizen"><CitizenNotifications /></ProtectedRoute>
          </DashboardLayout>
        } />
        <Route path="/citizen/feedback" element={
          <DashboardLayout>
            <ProtectedRoute requiredRole="citizen"><CitizenFeedback /></ProtectedRoute>
          </DashboardLayout>
        } />
        <Route path="/citizen/tokens" element={<DashboardLayout><ProtectedRoute requiredRole="citizen"><CitizenTokens /></ProtectedRoute></DashboardLayout>} />
        <Route path="/citizen/documents" element={<DashboardLayout><ProtectedRoute requiredRole="citizen"><CitizenDocuments /></ProtectedRoute></DashboardLayout>} />
        <Route path="/citizen/history" element={<DashboardLayout><ProtectedRoute requiredRole="citizen"><CitizenHistory /></ProtectedRoute></DashboardLayout>} />
        <Route path="/citizen/complaints" element={<DashboardLayout><ProtectedRoute requiredRole="citizen"><CitizenComplaints /></ProtectedRoute></DashboardLayout>} />
        <Route path="/citizen/profile" element={<DashboardLayout><ProtectedRoute requiredRole="citizen"><CitizenProfile /></ProtectedRoute></DashboardLayout>} />
        <Route path="/citizen/settings" element={<DashboardLayout><ProtectedRoute requiredRole="citizen"><CitizenSettings /></ProtectedRoute></DashboardLayout>} />

        {/* ── Officer Routes ── */}
        <Route path="/officer/dashboard" element={
          <DashboardLayout>
            <ProtectedRoute requiredRole="officer"><OfficerDashboard /></ProtectedRoute>
          </DashboardLayout>
        } />
        <Route path="/officer/queue" element={<DashboardLayout><ProtectedRoute requiredRole="officer"><OfficerQueue /></ProtectedRoute></DashboardLayout>} />
        <Route path="/officer/appointments" element={<DashboardLayout><ProtectedRoute requiredRole="officer"><OfficerAppointments /></ProtectedRoute></DashboardLayout>} />
        <Route path="/officer/walkin" element={<DashboardLayout><ProtectedRoute requiredRole="officer"><OfficerWalkin /></ProtectedRoute></DashboardLayout>} />
        <Route path="/officer/documents" element={<DashboardLayout><ProtectedRoute requiredRole="officer"><OfficerDocuments /></ProtectedRoute></DashboardLayout>} />
        <Route path="/officer/completed" element={<DashboardLayout><ProtectedRoute requiredRole="officer"><OfficerCompleted /></ProtectedRoute></DashboardLayout>} />
        <Route path="/officer/reports" element={<DashboardLayout><ProtectedRoute requiredRole="officer"><OfficerReports /></ProtectedRoute></DashboardLayout>} />
        <Route path="/officer/notifications" element={<DashboardLayout><ProtectedRoute requiredRole="officer"><OfficerNotifications /></ProtectedRoute></DashboardLayout>} />
        <Route path="/officer/profile" element={<DashboardLayout><ProtectedRoute requiredRole="officer"><OfficerProfile /></ProtectedRoute></DashboardLayout>} />

        {/* ── Admin Routes ── */}
        <Route path="/admin/dashboard" element={
          <DashboardLayout>
            <ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>
          </DashboardLayout>
        } />
        <Route path="/admin/offices" element={<DashboardLayout><ProtectedRoute requiredRole="admin"><AdminOffices /></ProtectedRoute></DashboardLayout>} />
        <Route path="/admin/departments" element={<DashboardLayout><ProtectedRoute requiredRole="admin"><AdminDepartments /></ProtectedRoute></DashboardLayout>} />
        <Route path="/admin/services" element={<DashboardLayout><ProtectedRoute requiredRole="admin"><AdminServices /></ProtectedRoute></DashboardLayout>} />
        <Route path="/admin/officers" element={<DashboardLayout><ProtectedRoute requiredRole="admin"><AdminOfficers /></ProtectedRoute></DashboardLayout>} />
        <Route path="/admin/citizens" element={<DashboardLayout><ProtectedRoute requiredRole="admin"><AdminCitizens /></ProtectedRoute></DashboardLayout>} />
        <Route path="/admin/queue-monitor" element={<DashboardLayout><ProtectedRoute requiredRole="admin"><AdminQueueMonitor /></ProtectedRoute></DashboardLayout>} />
        <Route path="/admin/reports" element={<DashboardLayout><ProtectedRoute requiredRole="admin"><AdminReports /></ProtectedRoute></DashboardLayout>} />
        <Route path="/admin/analytics" element={<DashboardLayout><ProtectedRoute requiredRole="admin"><AdminAnalytics /></ProtectedRoute></DashboardLayout>} />
        <Route path="/admin/feedback" element={<DashboardLayout><ProtectedRoute requiredRole="admin"><AdminFeedback /></ProtectedRoute></DashboardLayout>} />
        <Route path="/admin/notifications" element={<DashboardLayout><ProtectedRoute requiredRole="admin"><AdminNotifications /></ProtectedRoute></DashboardLayout>} />
        <Route path="/admin/settings" element={<DashboardLayout><ProtectedRoute requiredRole="admin"><AdminSettings /></ProtectedRoute></DashboardLayout>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
