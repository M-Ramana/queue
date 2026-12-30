import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Wifi, Bell, Clock, ChevronRight, CheckCircle, AlertCircle, Plus } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import { useAppStore } from '../../store/useAppStore';
import { myAppointments, notifications } from '../../data/mockData';

const quickActions = [
  { label: 'Book Appointment', icon: '📅', to: '/book', hint: 'Schedule a new slot' },
  { label: 'Track Queue', icon: '📡', to: '/track', hint: 'Live position update' },
  { label: 'My Tokens', icon: '🎫', to: '/citizen/tokens', hint: 'View digital tokens' },
  { label: 'Upload Docs', icon: '📤', to: '/citizen/documents', hint: 'Add new document' },
  { label: 'Service History', icon: '📋', to: '/citizen/history', hint: 'Past appointments' },
  { label: 'Give Feedback', icon: '⭐', to: '/citizen/feedback', hint: 'Rate your experience' },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function CitizenDashboard() {
  const { user } = useAppStore();
  const navigate = useNavigate();
  const upcoming = myAppointments.find(a => a.status === 'upcoming');
  const pendingVerif = myAppointments.find(a => a.status === 'pending-verification');

  return (
    <div className="flex">
      <Sidebar role="citizen" />
      <main className="main-content flex-1 min-w-0">

        {/* ── Page header ── */}
        <div className="flex items-start justify-between mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black text-white leading-tight">
              Namaste, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p className="text-white/45 text-[15px] mt-2">Welcome back to your government services portal</p>
          </div>
          <button onClick={() => navigate('/book')}
            className="btn-primary flex-shrink-0 flex items-center gap-2 text-[14px]">
            <Plus size={16} /> New Appointment
          </button>
        </div>

        {/* ── Alert banners ── */}
        <div className="space-y-4 mb-10">
          {upcoming && (
            <motion.div {...fade(0)}
              className="glass-card-flat p-6 border border-orange-500/20 rounded-2xl flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-500/15 flex items-center justify-center flex-shrink-0 border border-orange-500/20">
                  <Calendar size={20} className="text-orange-400" />
                </div>
                <div>
                  <p className="text-orange-400 font-bold text-[13px] uppercase tracking-wider mb-1">
                    Upcoming Appointment
                  </p>
                  <p className="text-white font-bold text-[16px] mb-1">{upcoming.service}</p>
                  <p className="text-white/55 text-[14px] mb-3">
                    {upcoming.office} · {upcoming.date} at {upcoming.time}
                  </p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="badge status-green text-[11px]">Token: {upcoming.tokenNo}</span>
                    <span className="text-white/40 text-[13px] flex items-center gap-1">
                      <Clock size={12} /> {upcoming.estimatedWait} wait
                    </span>
                    <span className="text-white/40 text-[13px]">{upcoming.queuePosition} ahead</span>
                  </div>
                </div>
              </div>
              <button onClick={() => navigate('/track')}
                className="btn-blue flex-shrink-0 flex items-center gap-2 text-[13px]">
                <Wifi size={14} /> Track
              </button>
            </motion.div>
          )}

          {pendingVerif && (
            <motion.div {...fade(0.05)}
              className="glass-card-flat p-5 border border-yellow-500/20 rounded-2xl flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-yellow-500/12 flex items-center justify-center flex-shrink-0">
                <AlertCircle size={18} className="text-yellow-400" />
              </div>
              <div>
                <p className="text-yellow-400 font-bold text-[13px]">Document Verification Pending</p>
                <p className="text-white/60 text-[13px] mt-0.5">
                  {pendingVerif.service} at {pendingVerif.office} — Documents under review by officer.
                </p>
              </div>
            </motion.div>
          )}
        </div>

        {/* ── Stats grid ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            { label: 'Total Appointments', value: myAppointments.length, cls: 'stat-card-blue', icon: '📅', sub: 'All time' },
            { label: 'Completed Services', value: 1, cls: 'stat-card-green', icon: '✅', sub: 'Successful' },
            { label: 'Pending Visits', value: 2, cls: 'stat-card-saffron', icon: '⏳', sub: 'Scheduled' },
            { label: 'Hours Saved', value: '4.5', cls: 'stat-card-yellow', icon: '⏱️', sub: 'No waiting' },
          ].map((s, i) => (
            <motion.div key={i} {...fade(0.06 * i)} className={`stat-card ${s.cls}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="text-3xl">{s.icon}</div>
              </div>
              <div>
                <p className="text-4xl font-black text-white mb-1">{s.value}</p>
                <p className="text-white/60 text-[13px] font-medium">{s.label}</p>
                <p className="text-white/30 text-[11px] mt-1">{s.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Quick actions ── */}
        <motion.div {...fade(0.12)} className="mb-16">
          <h2 className="text-[20px] font-bold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {quickActions.map((q, i) => (
              <button key={i} onClick={() => navigate(q.to)}
                className="glass-card p-5 flex flex-col items-center gap-3 hover:border-orange-500/25 group">
                <div className="text-3xl">{q.icon}</div>
                <div className="text-center">
                  <p className="text-white/75 text-[12px] font-semibold group-hover:text-white transition-colors leading-snug">
                    {q.label}
                  </p>
                  <p className="text-white/30 text-[10px] mt-0.5">{q.hint}</p>
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── Bottom grid: Appointments + Notifications ── */}
        <div className="grid lg:grid-cols-5 gap-8">

          {/* Appointments — 3 cols */}
          <motion.div {...fade(0.15)} className="lg:col-span-3 glass-card overflow-hidden">
            <div className="px-8 py-6 border-b border-white/07 flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-white">My Appointments</h2>
              <Link to="/citizen/appointments"
                className="text-orange-400 text-[14px] font-medium hover:underline flex items-center gap-1">
                View All <ChevronRight size={13} />
              </Link>
            </div>
            <div className="divide-y divide-white/05">
              {myAppointments.map(apt => (
                <div key={apt.id} className="px-8 py-6 flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${apt.status === 'completed' ? 'bg-green-500/12' :
                      apt.status === 'upcoming' ? 'bg-orange-500/12' : 'bg-yellow-500/12'
                    }`}>
                    {apt.status === 'completed' ? <CheckCircle size={19} className="text-green-400" /> :
                      apt.status === 'upcoming' ? <Calendar size={19} className="text-orange-400" /> :
                        <AlertCircle size={19} className="text-yellow-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-[14px] truncate">{apt.service}</p>
                    <p className="text-white/45 text-[12px] mt-0.5 truncate">{apt.office}</p>
                    <div className="flex items-center gap-2.5 mt-2 flex-wrap">
                      <span className="text-white/40 text-[12px]">{apt.date}</span>
                      <span className="text-white/20">·</span>
                      <span className={`badge text-[10px] ${apt.docStatus === 'verified' ? 'status-green' : 'status-yellow'}`}>
                        docs {apt.docStatus}
                      </span>
                    </div>
                  </div>
                  <span className={`badge text-[11px] flex-shrink-0 ${apt.status === 'completed' ? 'status-green' :
                      apt.status === 'upcoming' ? 'bg-orange-500/15 border border-orange-500/35 text-orange-400' :
                        'status-yellow'
                    }`}>
                    {apt.status.replace('-', ' ')}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Notifications — 2 cols */}
          <motion.div {...fade(0.18)} className="lg:col-span-2 glass-card overflow-hidden">
            <div className="px-8 py-6 border-b border-white/07 flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-white flex items-center gap-3">
                <Bell size={18} className="text-orange-400" /> Notifications
              </h2>
              <Link to="/citizen/notifications"
                className="text-orange-400 text-[14px] font-medium hover:underline">
                All
              </Link>
            </div>
            <div className="divide-y divide-white/05">
              {notifications.slice(0, 4).map(n => (
                <div key={n.id} className={`px-5 py-4 flex items-start gap-3 ${!n.read ? 'bg-blue-500/02' : ''}`}>
                  {!n.read && (
                    <div className="w-2 h-2 rounded-full bg-orange-400 flex-shrink-0 mt-2" />
                  )}
                  <div className={!n.read ? '' : 'pl-5'}>
                    <p className="text-white font-semibold text-[13px] leading-snug">{n.title}</p>
                    <p className="text-white/50 text-[12px] mt-1 leading-relaxed">{n.message}</p>
                    <p className="text-white/25 text-[11px] mt-2">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </main>
    </div>
  );
}
