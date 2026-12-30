import { notifications } from '../../data/mockData';
import { Bell, CheckCheck, Menu } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import { useAppStore } from '../../store/useAppStore';

const iconMap = { success: '✅', info: 'ℹ️', warning: '⚠️', error: '❌' };
const colorMap = { success: '#06D6A0', info: '#1a56db', warning: '#FFD60A', error: '#EF233C' };

export default function CitizenNotifications() {
  const { toggleSidebar, markAllRead } = useAppStore();

  return (
    <div className="flex">
      <Sidebar role="citizen" />
      <main className="main-content flex-1">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={toggleSidebar} className="p-2 rounded-lg hover:bg-white/05 text-white/60 md:hidden"><Menu size={20} /></button>
            <div>
              <h1 className="text-2xl font-black text-white">Notifications</h1>
              <p className="text-white/50 text-sm">Updates on your appointments and services</p>
            </div>
          </div>
          <button onClick={markAllRead} className="btn-secondary text-sm py-2 px-4 flex items-center gap-2">
            <CheckCheck size={14} /> Mark all read
          </button>
        </div>

        <div className="space-y-3">
          {notifications.map(n => (
            <div key={n.id} className={`glass-card p-5 flex items-start gap-4 border transition-all ${!n.read ? 'border-white/15' : 'border-transparent'}`}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl"
                style={{ background: `${colorMap[n.type]}15`, border: `1px solid ${colorMap[n.type]}30` }}>
                {iconMap[n.type]}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-white font-bold text-sm">{n.title}</p>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-orange-400 flex-shrink-0" />}
                </div>
                <p className="text-white/60 text-sm leading-relaxed">{n.message}</p>
                <p className="text-white/30 text-xs mt-2">{n.time}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
