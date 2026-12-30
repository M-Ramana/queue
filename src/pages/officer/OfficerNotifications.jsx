import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import { Bell, AlertTriangle, Info } from 'lucide-react';

export default function OfficerNotifications() {
  const notifications = [
    { id: 1, type: 'alert', title: 'System Maintenance', desc: 'Server will be down for maintenance from 2 AM to 4 AM tonight.', time: '2 hours ago', icon: AlertTriangle, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
    { id: 2, type: 'info', title: 'New Department Guidelines', desc: 'Please review the updated guidelines for Income Certificate verification.', time: '5 hours ago', icon: Info, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { id: 3, type: 'system', title: 'Shift Started', desc: 'Your shift has been logged successfully at Counter 3.', time: '8 hours ago', icon: Bell, color: 'text-white/60', bg: 'bg-white/10' },
  ];

  return (
    <div className="flex">
      <Sidebar role="officer" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader title="Notifications" subtitle="System alerts and department announcements" />
        
        <div className="glass-card max-w-3xl overflow-hidden">
          <div className="px-8 py-6 border-b border-white/05 flex items-center justify-between">
            <h3 className="text-[16px] font-bold text-white">All Alerts</h3>
            <button className="text-orange-400 text-[13px] font-medium hover:underline">Mark all as read</button>
          </div>
          <div className="divide-y divide-white/05">
            {notifications.map(n => (
              <div key={n.id} className="p-8 flex items-start gap-5 hover:bg-white/02 transition-colors">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${n.bg} ${n.color}`}>
                  <n.icon size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-[15px] mb-1">{n.title}</h4>
                  <p className="text-white/60 text-[14px] leading-relaxed mb-2">{n.desc}</p>
                  <p className="text-white/30 text-[12px]">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
