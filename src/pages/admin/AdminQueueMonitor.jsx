import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import { countersLive } from '../../data/mockData';

export default function AdminQueueMonitor() {
  return (
    <div className="flex">
      <Sidebar role="admin" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader title="Live Queue Monitor" subtitle="Real-time monitoring of all active counters" />
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {countersLive.map(c => (
            <div key={c.id}
              className={`glass-card p-10 border ${c.status === 'active' ? 'border-green-500/18' : 'border-yellow-500/18'}`}>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-white font-bold text-[18px]">Counter {c.number}</p>
                  <p className="text-white/40 text-[14px] mt-1">{c.officer}</p>
                </div>
                <span className={`badge text-[12px] ${c.status === 'active' ? 'status-green' : 'status-yellow'}`}>
                  {c.status}
                </span>
              </div>

              <div className="text-center py-8 mb-6 rounded-2xl bg-white/04 border border-white/07">
                <p className="text-white/40 text-[12px] uppercase tracking-widest mb-2">Now Serving</p>
                <p className="text-4xl font-black text-white">{c.serving || '—'}</p>
              </div>

              <div className="flex justify-between text-[14px]">
                <span className="text-white/40">Next: <span className="text-white font-semibold">{c.next || '—'}</span></span>
                <span className="text-white/40">Served: <span className="text-white font-bold">{c.served}</span></span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
