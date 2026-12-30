import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart2, Building2, Users, UserCog, TrendingUp, Clock, Star, Download, Megaphone, RefreshCw } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import Sidebar from '../../components/Sidebar';
import { useAppStore } from '../../store/useAppStore';
import { adminStats, dailyVisitorsData, deptWiseData, waitTimeData, officers, countersLive, feedbackData } from '../../data/mockData';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay },
});

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass border border-white/12 rounded-xl px-4 py-3">
      <p className="text-white/70 text-[12px] mb-1.5 font-medium">{label}</p>
      {payload.map(p => (
        <p key={p.name} className="text-[13px] font-bold" style={{ color: p.color }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');
  const tabs = ['overview', 'analytics', 'officers', 'queue monitor'];

  const statCards = [
    { label: 'Total Offices', value: adminStats.totalOffices, cls: 'stat-card-blue', icon: Building2, sub: 'State-wide' },
    { label: 'Active Officers', value: adminStats.activeOfficers.toLocaleString(), cls: 'stat-card-green', icon: UserCog, sub: 'On duty today' },
    { label: "Today's Visitors", value: adminStats.todayVisitors.toLocaleString(), cls: 'stat-card-saffron', icon: Users, sub: 'All offices' },
    { label: 'Pending Appointments', value: adminStats.pendingAppointments.toLocaleString(), cls: 'stat-card-purple', icon: Clock, sub: 'To be served' },
    { label: 'Completed Services', value: adminStats.completedServices.toLocaleString(), cls: 'stat-card-green', icon: TrendingUp, sub: 'Today' },
    { label: 'Avg Wait Time', value: `${adminStats.avgWaitMinutes} min`, cls: 'stat-card-blue', icon: Clock, sub: 'All offices' },
    { label: 'Peak Hour', value: '11AM – 12PM', cls: 'stat-card-saffron', icon: BarChart2, sub: 'Busiest period' },
    { label: 'Satisfaction Score', value: `${adminStats.satisfactionScore} ★`, cls: 'stat-card-yellow', icon: Star, sub: 'Citizen rating' },
  ];

  return (
    <div className="flex">
      <Sidebar role="admin" />
      <main className="main-content flex-1 min-w-0">

        {/* ── Header ── */}
        <div className="flex items-start justify-between mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black text-white leading-tight">Admin Dashboard</h1>
            <p className="text-white/45 text-[15px] mt-2">State-wide government operations overview</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-secondary flex items-center gap-2 text-[13px] py-2.5 px-5">
              <Download size={14} /> Export Report
            </button>
            <button className="btn-primary flex items-center gap-2 text-[13px] py-2.5 px-5">
              <Megaphone size={14} /> Broadcast
            </button>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div className="flex gap-1 p-1.5 glass-card-flat rounded-2xl mb-10 w-fit">
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2.5 rounded-xl text-[13px] font-medium capitalize transition-all ${tab === t ? 'bg-orange-500/18 text-orange-400 border border-orange-500/28' : 'text-white/45 hover:text-white/80'
                }`}>
              {t}
            </button>
          ))}
        </div>

        {/* ════════ OVERVIEW ════════ */}
        {tab === 'overview' && (
          <div>
            {/* Stats 8-grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {statCards.map((s, i) => (
                <motion.div key={i} {...fade(0.04 * i)} className={`stat-card ${s.cls}`}>
                  <div className="mb-4">
                    <s.icon size={22} className="opacity-55" />
                  </div>
                  <p className="text-3xl font-black text-white mb-1">{s.value}</p>
                  <p className="text-white/60 text-[13px] font-medium">{s.label}</p>
                  <p className="text-white/30 text-[11px] mt-1">{s.sub}</p>
                </motion.div>
              ))}
            </div>

            {/* Charts row */}
            <div className="grid lg:grid-cols-2 gap-10 mb-10">
              <motion.div {...fade(0.12)} className="glass-card p-10">
                <h2 className="text-[16px] font-bold text-white mb-6">Daily Visitors This Week</h2>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={dailyVisitorsData} barGap={4}>
                    <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.38)', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'rgba(255,255,255,0.38)', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="online" name="Online" fill="#1a56db" radius={[5, 5, 0, 0]} />
                    <Bar dataKey="walkin" name="Walk-in" fill="#FF6B35" radius={[5, 5, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>

              <motion.div {...fade(0.14)} className="glass-card p-10">
                <h2 className="text-[16px] font-bold text-white mb-6">Average Wait Time (Today)</h2>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={waitTimeData}>
                    <XAxis dataKey="hour" tick={{ fill: 'rgba(255,255,255,0.38)', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'rgba(255,255,255,0.38)', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                    <Line dataKey="avg" name="Avg Wait (min)" stroke="#06D6A0" strokeWidth={2.5}
                      dot={{ fill: '#06D6A0', r: 4, strokeWidth: 0 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>
            </div>

            {/* Pie + Feedback row */}
            <div className="grid lg:grid-cols-2 gap-10">
              <motion.div {...fade(0.16)} className="glass-card p-10">
                <h2 className="text-[16px] font-bold text-white mb-6">Department-wise Requests</h2>
                <div className="flex items-center gap-8">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie data={deptWiseData} dataKey="requests" nameKey="dept"
                        cx="50%" cy="50%" outerRadius={80} innerRadius={44} paddingAngle={3}>
                        {deptWiseData.map((d, i) => <Cell key={i} fill={d.color} />)}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-3 flex-shrink-0 min-w-[120px]">
                    {deptWiseData.map(d => (
                      <div key={d.dept} className="flex items-center gap-2.5">
                        <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: d.color }} />
                        <span className="text-white/55 text-[12px]">{d.dept}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div {...fade(0.18)} className="glass-card overflow-hidden">
                <div className="px-6 py-5 border-b border-white/07">
                  <h2 className="text-[16px] font-bold text-white">Citizen Feedback</h2>
                </div>
                <div className="divide-y divide-white/05">
                  {feedbackData.map(f => (
                    <div key={f.id} className="px-6 py-5">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-white font-semibold text-[14px]">{f.citizen}</p>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map(s => (
                            <span key={s} className={`text-[14px] ${s <= f.rating ? 'star-filled' : 'star-empty'}`}>★</span>
                          ))}
                        </div>
                      </div>
                      <p className="text-white/55 text-[13px] leading-relaxed">{f.comment}</p>
                      <p className="text-white/30 text-[11px] mt-2">{f.service} · {f.office}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {/* ════════ ANALYTICS ════════ */}
        {tab === 'analytics' && (
          <div className="space-y-10">
            <div className="glass-card p-10">
              <h2 className="text-[16px] font-bold text-white mb-6">Weekly Visitor Trend</h2>
              <ResponsiveContainer width="100%" height={270}>
                <BarChart data={dailyVisitorsData}>
                  <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 13 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 13 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                  <Bar dataKey="visitors" name="Total Visitors" fill="#1a56db" radius={[7, 7, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="glass-card p-7">
              <h2 className="text-[16px] font-bold text-white mb-6">Hourly Wait Time Analysis</h2>
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={waitTimeData}>
                  <XAxis dataKey="hour" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 13 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 13 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                  <Line dataKey="avg" name="Avg Wait (min)" stroke="#FF6B35" strokeWidth={3}
                    dot={{ fill: '#FF6B35', r: 5, strokeWidth: 0 }} activeDot={{ r: 7 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ════════ OFFICERS ════════ */}
        {tab === 'officers' && (
          <div className="glass-card overflow-hidden">
            <div className="px-6 py-5 border-b border-white/07 flex items-center justify-between">
              <h2 className="text-[16px] font-bold text-white">Officer Performance Today</h2>
              <button className="btn-ghost text-[13px] py-2 flex items-center gap-2">
                <Download size={13} /> Export
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>Officer</th>
                    <th>Badge</th>
                    <th>Office</th>
                    <th>Counter</th>
                    <th>Served</th>
                    <th>Avg Time</th>
                    <th>Rating</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {officers.map(o => (
                    <tr key={o.id}>
                      <td className="font-semibold text-white">{o.name}</td>
                      <td className="text-white/45 text-[12px]">{o.badge}</td>
                      <td className="text-white/60">{o.office.split(' ').slice(0, 2).join(' ')}</td>
                      <td className="text-white/70">C{o.counter}</td>
                      <td className="font-bold text-white">{o.served}</td>
                      <td className="text-white/60">{o.avgTime} min</td>
                      <td>
                        <div className="flex items-center gap-1.5">
                          <span className="text-yellow-400 text-[14px]">★</span>
                          <span className="text-white font-semibold">{o.rating}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`badge text-[11px] ${o.status === 'active' ? 'status-green' : 'status-yellow'}`}>
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ════════ QUEUE MONITOR ════════ */}
        {tab === 'queue monitor' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[18px] font-bold text-white">Live Queue — All Counters</h2>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="live-dot" />
                  <span className="text-green-400 text-[13px] font-semibold">Live</span>
                </div>
                <button className="btn-ghost text-[13px] py-2 px-3">
                  <RefreshCw size={14} />
                </button>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {countersLive.map(c => (
                <div key={c.id}
                  className={`glass-card p-7 border ${c.status === 'active' ? 'border-green-500/18' : 'border-yellow-500/18'}`}>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-white font-bold text-[16px]">Counter {c.number}</p>
                      <p className="text-white/40 text-[13px] mt-0.5">{c.officer}</p>
                    </div>
                    <span className={`badge text-[11px] ${c.status === 'active' ? 'status-green' : 'status-yellow'}`}>
                      {c.status}
                    </span>
                  </div>

                  <div className="text-center py-6 mb-5 rounded-2xl bg-white/04 border border-white/07">
                    <p className="text-white/40 text-[11px] uppercase tracking-widest mb-2">Now Serving</p>
                    <p className="text-3xl font-black text-white">{c.serving || '—'}</p>
                  </div>

                  <div className="flex justify-between text-[13px]">
                    <span className="text-white/40">Next: <span className="text-white font-semibold">{c.next || '—'}</span></span>
                    <span className="text-white/40">Served: <span className="text-white font-bold">{c.served}</span></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
