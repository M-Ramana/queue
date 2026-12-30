import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import { Users, FilePlus } from 'lucide-react';

export default function OfficerWalkin() {
  return (
    <div className="flex">
      <Sidebar role="officer" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="Walk-in Visitors" 
          subtitle="Generate instant tokens for unreserved citizens"
        />

        <div className="glass-card max-w-3xl p-10">
          <div className="flex items-center gap-4 mb-8 border-b border-white/05 pb-6">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-400">
              <Users size={28} />
            </div>
            <div>
              <h2 className="text-[20px] font-bold text-white">Issue Walk-in Token</h2>
              <p className="text-white/50 text-[14px]">This will add the citizen to the live queue instantly.</p>
            </div>
          </div>

          <form className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[13px] font-medium text-white/60 mb-2">Citizen Name</label>
                <input type="text" className="input-field w-full" placeholder="e.g. Ramesh Kumar" />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-white/60 mb-2">Phone Number</label>
                <input type="text" className="input-field w-full" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[13px] font-medium text-white/60 mb-2">Required Service</label>
                <select className="input-field w-full">
                  <option>Select a service...</option>
                  <option>Income Certificate</option>
                  <option>Community Certificate</option>
                  <option>Nativity Certificate</option>
                  <option>Patta Transfer</option>
                </select>
              </div>
            </div>

            <div className="pt-6">
              <button type="button" className="btn-primary w-full py-4 text-[16px] font-bold flex items-center justify-center gap-3">
                <FilePlus size={20} /> Generate Token & Print Receipt
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
