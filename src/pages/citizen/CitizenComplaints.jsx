import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import { MessageSquare, AlertCircle } from 'lucide-react';

export default function CitizenComplaints() {
  return (
    <div className="flex">
      <Sidebar role="citizen" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="Complaints & Support" 
          subtitle="Raise a ticket regarding delayed services or staff behavior"
        />

        <div className="grid lg:grid-cols-2 gap-10">
          <div className="glass-card p-10">
            <h2 className="text-[20px] font-bold text-white mb-8 flex items-center gap-3">
              <MessageSquare className="text-orange-400" /> New Complaint
            </h2>
            
            <form className="space-y-6">
              <div>
                <label className="block text-[13px] font-medium text-white/60 mb-2">Issue Category</label>
                <select className="input-field w-full">
                  <option>Service Delay</option>
                  <option>Staff Behavior</option>
                  <option>Technical Issue</option>
                  <option>Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-[13px] font-medium text-white/60 mb-2">Related Token/Service (Optional)</label>
                <input type="text" className="input-field w-full" placeholder="e.g. TN-2024-1542" />
              </div>

              <div>
                <label className="block text-[13px] font-medium text-white/60 mb-2">Description</label>
                <textarea className="input-field w-full h-32 resize-none" placeholder="Explain your issue in detail..."></textarea>
              </div>

              <button type="button" className="btn-primary w-full py-3">Submit Complaint</button>
            </form>
          </div>

          <div className="space-y-6">
            <h2 className="text-[20px] font-bold text-white mb-6">Recent Tickets</h2>
            <div className="glass-card p-8 border border-white/05">
              <div className="flex items-center justify-between mb-4">
                <span className="text-white font-bold text-[16px]">TKT-8842</span>
                <span className="badge status-yellow text-[11px]">In Progress</span>
              </div>
              <p className="text-white/60 text-[14px] leading-relaxed mb-4">
                Service delay for Income Certificate. Applied 2 weeks ago, still in document verification stage.
              </p>
              <div className="flex items-center gap-2 text-white/30 text-[12px]">
                <AlertCircle size={14} /> Submitted on 2024-08-01
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
