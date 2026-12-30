import { Link, useLocation } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import {
  LayoutDashboard, CalendarCheck, FileText, QrCode, Wifi, Upload,
  History, Bell, MessageSquare, AlertCircle, User, Settings, X, LogOut,
  Clock, Users, Building2, FolderOpen, ShieldCheck, BarChart2,
  ClipboardList, UserCog, MapPin, Megaphone,
} from 'lucide-react';

const citizenLinks = [
  { section: 'Main' },
  { to: '/citizen/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/book', label: 'Book Appointment', icon: CalendarCheck },
  { to: '/citizen/appointments', label: 'My Appointments', icon: FileText },
  { to: '/citizen/tokens', label: 'Digital Tokens', icon: QrCode },
  { section: 'Services' },
  { to: '/track', label: 'Live Queue', icon: Wifi },
  { to: '/citizen/documents', label: 'Upload Documents', icon: Upload },
  { to: '/citizen/history', label: 'Service History', icon: History },
  { section: 'Account' },
  { to: '/citizen/notifications', label: 'Notifications', icon: Bell },
  { to: '/citizen/feedback', label: 'Feedback', icon: MessageSquare },
  { to: '/citizen/complaints', label: 'Complaints', icon: AlertCircle },
  { to: '/citizen/profile', label: 'Profile', icon: User },
  { to: '/citizen/settings', label: 'Settings', icon: Settings },
];

const officerLinks = [
  { section: 'Operations' },
  { to: '/officer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/officer/queue', label: "Today's Queue", icon: Clock },
  { to: '/officer/appointments', label: 'Appointments', icon: CalendarCheck },
  { to: '/officer/walkin', label: 'Walk-in Visitors', icon: Users },
  { section: 'Tools' },
  { to: '/officer/documents', label: 'Document Verify', icon: ShieldCheck },
  { to: '/officer/completed', label: 'Completed', icon: History },
  { to: '/officer/reports', label: 'Reports', icon: BarChart2 },
  { section: 'Account' },
  { to: '/officer/notifications', label: 'Notifications', icon: Bell },
  { to: '/officer/profile', label: 'Profile', icon: User },
];

const adminLinks = [
  { section: 'Overview' },
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/queue-monitor', label: 'Queue Monitor', icon: Wifi },
  { section: 'Management' },
  { to: '/admin/offices', label: 'Government Offices', icon: Building2 },
  { to: '/admin/departments', label: 'Departments', icon: FolderOpen },
  { to: '/admin/services', label: 'Services', icon: ClipboardList },
  { to: '/admin/officers', label: 'Officers', icon: UserCog },
  { to: '/admin/citizens', label: 'Citizens', icon: Users },
  { section: 'Analytics' },
  { to: '/admin/reports', label: 'Reports', icon: BarChart2 },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart2 },
  { to: '/admin/feedback', label: 'Feedback', icon: MessageSquare },
  { section: 'System' },
  { to: '/admin/notifications', label: 'Notifications', icon: Megaphone },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

const portalMeta = {
  citizen: { label: 'Citizen Portal', color: '#60a5fa', accent: 'rgba(96,165,250,0.12)', links: citizenLinks },
  officer: { label: 'Officer Portal', color: '#06D6A0', accent: 'rgba(6,214,160,0.12)', links: officerLinks },
  admin:   { label: 'Admin Portal',   color: '#FF6B35', accent: 'rgba(255,107,53,0.12)', links: adminLinks },
};

export default function Sidebar({ role = 'citizen' }) {
  const { sidebarOpen, toggleSidebar, user, logout } = useAppStore();
  const location = useLocation();
  const meta = portalMeta[role];

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        {/* ── Header ── */}
        <div className="flex-shrink-0 px-5 pt-6 pb-5 border-b border-white/07">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-lg shadow-lg">
                🏛️
              </div>
              <div>
                <p className="text-white font-bold text-[14px] leading-tight">e-Sarkar</p>
                <p className="text-[11px] font-semibold leading-tight mt-0.5" style={{ color: meta.color }}>
                  {meta.label}
                </p>
              </div>
            </div>
            <button onClick={toggleSidebar}
              className="p-2 rounded-xl text-white/35 hover:text-white hover:bg-white/08 transition-all lg:hidden">
              <X size={16} />
            </button>
          </div>

          {/* User card */}
          {user && (
            <div className="flex items-center gap-3 p-3 rounded-2xl border border-white/08"
              style={{ background: meta.accent }}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white text-[13px] font-bold flex-shrink-0 shadow-lg">
                {user.avatar}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-white font-semibold text-[13px] truncate">{user.name}</p>
                <p className="text-white/40 text-[11px] truncate mt-0.5">{user.badge || user.phone || user.designation}</p>
              </div>
            </div>
          )}
        </div>

        {/* ── Navigation ── */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          {meta.links.map((item, i) => {
            if (item.section) {
              return (
                <p key={`sec-${i}`} className="sidebar-section-title">{item.section}</p>
              );
            }
            const Icon = item.icon;
            const isActive = location.pathname === item.to;
            return (
              <Link key={item.to} to={item.to}
                onClick={() => { if (window.innerWidth < 1024) toggleSidebar(); }}
                className={`sidebar-link ${isActive ? 'active' : ''}`}>
                <Icon size={16} className="flex-shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* ── Footer ── */}
        <div className="flex-shrink-0 px-3 py-4 border-t border-white/07">
          <button onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-[13px] font-medium text-white/50 hover:text-red-400 hover:bg-red-500/10 transition-all">
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
