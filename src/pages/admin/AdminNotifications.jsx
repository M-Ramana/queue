import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import { Send } from 'lucide-react';

export default function AdminNotifications() {
  return (
    <div className="flex">
      <Sidebar role="admin" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="Broadcast & Notifications" 
          subtitle="Send system-wide alerts to citizens and officers"
        />
        
        <div className="glass-card max-w-4xl p-10">
          <form className="space-y-8">
            <div>
              <label className="block text-[14px] font-medium text-white/60 mb-3">Target Audience</label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                  <input type="radio" name="audience" className="w-4 h-4 accent-orange-500" defaultChecked /> All Users
                </label>
                <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                  <input type="radio" name="audience" className="w-4 h-4 accent-orange-500" /> Only Citizens
                </label>
                <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                  <input type="radio" name="audience" className="w-4 h-4 accent-orange-500" /> Only Officers
                </label>
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-medium text-white/60 mb-3">Notification Title</label>
              <input type="text" className="input-field w-full" placeholder="e.g. System Maintenance Alert" />
            </div>

            <div>
              <label className="block text-[14px] font-medium text-white/60 mb-3">Message Body</label>
              <textarea className="input-field w-full h-40 resize-none" placeholder="Type your broadcast message here..."></textarea>
            </div>

            <div className="flex justify-end pt-4">
              <button type="button" className="btn-primary py-3 px-10 flex items-center gap-2 text-[15px]">
                <Send size={18} /> Send Broadcast
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
