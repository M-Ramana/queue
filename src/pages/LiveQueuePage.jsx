import { useState, useEffect, useRef } from 'react';
import { Wifi, Users, Clock, ChevronRight, Volume2, RefreshCw } from 'lucide-react';
import { countersLive, todayQueue } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG as QRCode } from 'qrcode.react';

const myToken = 'TN-1542';
const totalAhead = 1;

export default function LiveQueuePage() {
  const [serving, setServing] = useState('TN-1541');
  const [nextToken, setNextToken] = useState('TN-1542');
  const [progress, setProgress] = useState(65);
  const [lastUpdated, setLastUpdated] = useState('just now');
  const [counters, setCounters] = useState(countersLive);
  const [flashing, setFlashing] = useState(false);

  // Simulate live queue updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated('just now');
      setFlashing(true);
      setTimeout(() => setFlashing(false), 800);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const queueItems = todayQueue.filter(t => ['waiting', 'serving'].includes(t.status));

  return (
    <div className="page-wrap py-12">
      <div className="content-container--narrow">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="section-label">Real-Time</p>
            <h1 className="text-3xl font-black text-white">Live Queue Status</h1>
            <div className="flex items-center gap-2 mt-1">
              <div className="live-dot" />
              <span className="text-white/50 text-sm">Updated {lastUpdated}</span>
            </div>
          </div>
          <button className="btn-secondary text-sm flex items-center gap-2">
            <RefreshCw size={14} /> Refresh
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* My Token */}
          <div className="token-card">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Your Token</p>
                <p className="queue-number text-5xl">{myToken}</p>
              </div>
              <div className="qr-container scale-75 -mt-2">
                <QRCode value={`esarkar.gov.in/token/${myToken}`} size={70} />
              </div>
            </div>

            <div className="space-y-2 mb-4">
              {[
                { label: 'Status', value: totalAhead === 0 ? '🔔 Your turn now!' : `${totalAhead} person ahead`, ok: totalAhead === 0 },
                { label: 'Est. Wait', value: totalAhead === 0 ? 'Proceed to counter' : '~8 minutes' },
                { label: 'Counter', value: 'Counter 3 — Revenue Dept.' },
                { label: 'Office', value: 'Tirunelveli Collectorate' },
              ].map(r => (
                <div key={r.label} className="flex justify-between text-sm">
                  <span className="text-white/45">{r.label}</span>
                  <span className={r.ok ? 'text-green-400 font-bold' : 'text-white/80'}>{r.value}</span>
                </div>
              ))}
            </div>

            {/* Progress bar */}
            <div>
              <div className="flex justify-between text-xs text-white/40 mb-1.5">
                <span>Queue Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="progress-bar">
                <motion.div className="progress-fill" animate={{ width: `${progress}%` }} transition={{ duration: 1.5 }} />
              </div>
            </div>

            {totalAhead === 0 && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="mt-4 p-3 rounded-xl bg-green-500/15 border border-green-500/40 text-center">
                <p className="text-green-400 font-bold">🔔 Please proceed to Counter 3 now!</p>
              </motion.div>
            )}
          </div>

          {/* Now Serving */}
          <div className="glass-card p-6">
            <p className="section-label mb-3">Now Serving</p>
            <AnimatePresence mode="wait">
              <motion.div key={serving} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
                className={`text-center mb-4 p-4 rounded-2xl transition-all ${flashing ? 'bg-orange-500/20' : 'bg-white/04'}`}>
                <p className="text-white/50 text-sm mb-1">Token Number</p>
                <p className="queue-number">{serving}</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <Volume2 size={14} className="text-orange-400" />
                  <p className="text-white/60 text-sm">Voice announcement active</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/04 border border-white/07 mb-3">
              <div className="flex-1">
                <p className="text-white/45 text-xs">Next Token</p>
                <p className="text-white font-bold">{nextToken}</p>
              </div>
              <ChevronRight size={16} className="text-white/30" />
            </div>

            {/* Counters overview */}
            <div>
              <p className="text-white/50 text-xs font-medium uppercase tracking-wider mb-2">Counter Status</p>
              <div className="space-y-2">
                {counters.slice(0, 4).map(c => (
                  <div key={c.id} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${c.status === 'active' ? 'bg-green-400 animate-pulse' : 'bg-yellow-400'}`} />
                      <span className="text-white/60">Counter {c.number}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-white/45 text-xs">{c.officer.split(' ')[0]}</span>
                      <span className={`font-semibold ${c.serving ? 'text-orange-400' : 'text-white/30'}`}>
                        {c.serving || '—'}
                      </span>
                      {c.status === 'break' && <span className="badge status-yellow text-xs">Break</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full queue list */}
        <div className="glass-card overflow-hidden">
          <div className="px-5 py-4 border-b border-white/07 flex items-center justify-between">
            <h2 className="text-white font-bold flex items-center gap-2">
              <Users size={16} className="text-orange-400" />
              Queue at Revenue Department — Counter 3
            </h2>
            <span className="badge status-green text-xs">{queueItems.length} in queue</span>
          </div>
          <table className="gov-table">
            <thead>
              <tr>
                <th>Position</th>
                <th>Token</th>
                <th>Service</th>
                <th>Time Slot</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {queueItems.map((t, i) => (
                <tr key={t.token} className={t.token === myToken ? 'bg-orange-500/08' : ''}>
                  <td>
                    <span className={`font-bold ${t.status === 'serving' ? 'text-green-400' : t.token === myToken ? 'text-orange-400' : 'text-white/60'}`}>
                      {t.status === 'serving' ? '▶' : `#${i}`}
                    </span>
                  </td>
                  <td>
                    <span className={`font-bold ${t.token === myToken ? 'text-orange-400' : 'text-white/80'}`}>
                      {t.token} {t.token === myToken && <span className="text-xs text-orange-400">(You)</span>}
                    </span>
                  </td>
                  <td><span className="text-white/65">{t.service}</span></td>
                  <td><span className="text-white/65">{t.time}</span></td>
                  <td>
                    <span className={`badge text-xs ${t.status === 'serving' ? 'status-green' :
                        t.status === 'walk-in' ? 'status-yellow' : 'bg-white/05 text-white/50 border border-white/10'
                      }`}>
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
