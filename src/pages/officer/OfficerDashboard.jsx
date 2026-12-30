import { useState } from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, SkipForward, RotateCcw, CheckCircle, UserPlus, Printer, Volume2 } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import { useAppStore } from '../../store/useAppStore';
import { todayQueue, countersLive } from '../../data/mockData';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay },
});

export default function OfficerDashboard() {
  const { user, currentToken, nextToken, callNext } = useAppStore();
  const [queue, setQueue] = useState(todayQueue);
  const [log, setLog] = useState([]);
  const [voiceOn, setVoiceOn] = useState(true);
  const [walkInCount, setWalkInCount] = useState(0);

  const served = queue.filter(t => t.status === 'completed').length;
  const waiting = queue.filter(t => t.status === 'waiting').length;
  const walkIns = queue.filter(t => t.status === 'walk-in').length;

  const doAction = (action) => {
    setLog(prev => [{ action, token: currentToken, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 6));
    if (action === 'Next') callNext();
  };

  const generateWalkIn = () => {
    const id = `WI-${Math.floor(Math.random() * 9000) + 1000}`;
    setQueue(prev => [...prev, { token: id, citizen: 'Walk-in Visitor', service: 'General Inquiry', time: 'Now', status: 'walk-in', counter: 3 }]);
    setWalkInCount(c => c + 1);
  };

  return (
    <div className="flex">
      <Sidebar role="officer" />
      <main className="main-content flex-1 min-w-0">

        {/* ── Page header ── */}
        <div className="flex items-start justify-between mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black text-white leading-tight">Officer Dashboard</h1>
            <p className="text-white/45 text-[15px] mt-2">
              {user?.name} &nbsp;·&nbsp; Counter {user?.counter} &nbsp;·&nbsp; {user?.dept}
            </p>
          </div>
          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-green-500/10 border border-green-500/20">
            <div className="live-dot" />
            <span className="text-green-400 text-[13px] font-semibold">Counter Active</span>
          </div>
        </div>

        {/* ── Stats ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {[
            { label: 'Served Today', value: served, cls: 'stat-card-green', icon: '✅', sub: 'Completed' },
            { label: 'In Queue', value: waiting, cls: 'stat-card-saffron', icon: '⏳', sub: 'Waiting now' },
            { label: 'Walk-ins', value: walkIns + walkInCount, cls: 'stat-card-blue', icon: '🚶', sub: 'Today' },
            { label: 'Avg. Service', value: '8.2 min', cls: 'stat-card-purple', icon: '⏱️', sub: 'Per citizen' },
          ].map((s, i) => (
            <motion.div key={i} {...fade(0.05 * i)} className={`stat-card ${s.cls}`}>
              <div className="text-3xl mb-4">{s.icon}</div>
              <p className="text-4xl font-black text-white mb-1">{s.value}</p>
              <p className="text-white/60 text-[13px] font-medium">{s.label}</p>
              <p className="text-white/30 text-[11px] mt-1">{s.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* ── Main grid ── */}
        <div className="grid lg:grid-cols-5 gap-10 mb-8">

          {/* Counter panel — 2 cols */}
          <motion.div {...fade(0.1)} className="lg:col-span-2 glass-card p-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[16px] font-bold text-white">Counter {user?.counter}</h2>
              <span className="badge status-green text-[11px]">Active</span>
            </div>

            {/* Now serving display */}
            <div className="text-center py-8 mb-6 rounded-2xl bg-white/04 border border-white/07 relative overflow-hidden">
              <div className="absolute inset-0 opacity-05"
                style={{ background: 'radial-gradient(circle, #FF6B35, transparent)' }} />
              <p className="text-white/40 text-[12px] uppercase tracking-widest mb-3">Now Serving</p>
              <motion.p key={currentToken}
                initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                className="queue-number text-6xl mb-3">
                {currentToken?.split('-')[2]}
              </motion.p>
              <p className="text-white/30 text-[13px]">{currentToken}</p>
            </div>

            {/* Next token */}
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/04 border border-white/07 mb-7">
              <div>
                <p className="text-white/40 text-[11px] uppercase tracking-wider">Next Token</p>
                <p className="text-white font-bold text-[16px] mt-0.5">{nextToken}</p>
              </div>
              <div className="ml-auto text-white/20 text-xl">›</div>
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <button onClick={() => doAction('Next')}
                className="btn-primary flex items-center justify-center gap-2 py-3.5 text-[14px]">
                <PhoneCall size={16} /> Call Next
              </button>
              <button onClick={() => doAction('Complete')}
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-semibold text-[14px] transition-all"
                style={{ background: 'rgba(6,214,160,0.15)', border: '1px solid rgba(6,214,160,0.35)', color: '#06D6A0' }}>
                <CheckCircle size={16} /> Complete
              </button>
              <button onClick={() => doAction('Skip')}
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-semibold text-[14px] transition-all"
                style={{ background: 'rgba(255,214,10,0.12)', border: '1px solid rgba(255,214,10,0.3)', color: '#FFD60A' }}>
                <SkipForward size={16} /> Skip/Hold
              </button>
              <button onClick={() => doAction('Recall')}
                className="btn-secondary flex items-center justify-center gap-2 py-3.5 text-[14px]">
                <RotateCcw size={15} /> Recall
              </button>
            </div>

            <div className="flex gap-3 mb-5">
              <button onClick={generateWalkIn}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-[13px] font-semibold transition-all"
                style={{ background: 'rgba(26,86,219,0.15)', border: '1px solid rgba(26,86,219,0.3)', color: '#60a5fa' }}>
                <UserPlus size={14} /> Walk-in Token
              </button>
              <button className="flex-1 btn-ghost text-[13px] py-3 justify-center">
                <Printer size={14} /> Print Receipt
              </button>
            </div>

            {/* Voice toggle */}
            <button onClick={() => setVoiceOn(v => !v)}
              className="w-full flex items-center gap-3 p-4 rounded-xl bg-white/04 border border-white/07 hover:bg-white/07 transition-all">
              <Volume2 size={15} className={voiceOn ? 'text-green-400' : 'text-white/30'} />
              <span className="text-white/55 text-[13px] flex-1 text-left">Voice Announcement</span>
              <div className={`w-10 h-5.5 rounded-full border transition-all relative ${voiceOn ? 'border-green-400' : 'border-white/20'}`}
                style={{ background: voiceOn ? 'rgba(6,214,160,0.3)' : 'rgba(255,255,255,0.05)', height: '22px' }}>
                <div className={`absolute top-0.5 w-4 h-4 rounded-full transition-all ${voiceOn ? 'right-0.5 bg-green-400' : 'left-0.5 bg-white/30'}`} />
              </div>
            </button>
          </motion.div>

          {/* Queue list — 3 cols */}
          <motion.div {...fade(0.12)} className="lg:col-span-3 glass-card overflow-hidden">
            <div className="px-8 py-6 border-b border-white/07 flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-white">Today's Queue</h2>
              <span className="badge status-yellow text-[11px]">{waiting} waiting</span>
            </div>
            <div className="divide-y divide-white/05 max-h-[480px] overflow-y-auto">
              {queue.map((t, i) => (
                <div key={t.token}
                  className={`px-8 py-5 flex items-center gap-5 transition-colors ${t.status === 'serving' ? 'bg-green-500/06' :
                      currentToken === t.token ? 'bg-orange-500/05' : ''
                    }`}>
                  <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${t.status === 'completed' ? 'bg-green-400' :
                      t.status === 'serving' ? 'bg-orange-400 animate-pulse' :
                        t.status === 'walk-in' ? 'bg-blue-400' : 'bg-white/20'
                    }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-[14px]">{t.token}</p>
                    <p className="text-white/40 text-[12px] mt-0.5 truncate">{t.citizen} · {t.service}</p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="text-white/35 text-[12px]">{t.time}</span>
                    <span className={`badge text-[10px] ${t.status === 'completed' ? 'status-green' :
                        t.status === 'serving' ? 'bg-orange-500/20 border border-orange-500/35 text-orange-400' :
                          t.status === 'walk-in' ? 'status-yellow' :
                            'bg-white/05 border border-white/08 text-white/35'
                      }`}>
                      {t.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Activity log ── */}
        {log.length > 0 && (
          <motion.div {...fade(0.15)} className="glass-card p-10">
            <h2 className="text-[16px] font-bold text-white mb-5">Recent Actions</h2>
            <div className="flex flex-wrap gap-3">
              {log.map((l, i) => (
                <div key={i} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/04 border border-white/08">
                  <span className="text-white/30 text-[12px]">{l.time}</span>
                  <span className={`badge text-[11px] ${l.action === 'Complete' ? 'status-green' :
                      l.action === 'Skip' ? 'status-yellow' :
                        l.action === 'Next' ? 'bg-orange-500/20 border border-orange-500/35 text-orange-400' :
                          'bg-white/05 border border-white/10 text-white/50'
                    }`}>{l.action}</span>
                  <span className="text-white/55 text-[13px] font-medium">{l.token}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

      </main>
    </div>
  );
}
