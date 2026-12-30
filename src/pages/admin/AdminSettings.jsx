import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';

export default function AdminSettings() {
  return (
    <div className="flex">
      <Sidebar role="admin" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader title="System Settings" subtitle="Global configuration for the e-Sarkar platform" />
        
        <div className="max-w-4xl space-y-8">
          <div className="glass-card p-10">
            <h3 className="text-[18px] font-bold text-white mb-6 border-b border-white/05 pb-4">General Settings</h3>
            
            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <label className="block text-[13px] font-medium text-white/60 mb-2">Platform Name</label>
                <input type="text" className="input-field w-full" defaultValue="e-Sarkar Portal" />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-white/60 mb-2">Support Email</label>
                <input type="email" className="input-field w-full" defaultValue="support@esarkar.gov.in" />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-white/60 mb-2">Default Language</label>
                <select className="input-field w-full">
                  <option selected>English</option>
                  <option>Tamil</option>
                  <option>Hindi</option>
                </select>
              </div>
              <div>
                <label className="block text-[13px] font-medium text-white/60 mb-2">Maintenance Mode</label>
                <select className="input-field w-full border-yellow-500/30 text-yellow-400">
                  <option selected>Disabled</option>
                  <option>Enabled</option>
                </select>
              </div>
            </div>
            
            <div className="mt-8 flex justify-end">
              <button className="btn-primary py-3 px-8">Save Configuration</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
