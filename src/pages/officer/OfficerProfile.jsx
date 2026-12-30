import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import { useAppStore } from '../../store/useAppStore';

export default function OfficerProfile() {
  const { user } = useAppStore();

  return (
    <div className="flex">
      <Sidebar role="officer" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader title="Officer Profile" subtitle="Manage your duty profile and station settings" />
        
        <div className="glass-card max-w-4xl p-10">
          <div className="flex items-center gap-8 mb-10 pb-10 border-b border-white/05">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-500 flex items-center justify-center text-3xl font-black text-white shadow-lg">
              {user?.avatar || 'OFC'}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">{user?.name || 'Officer Name'}</h2>
              <p className="text-white/50 text-[15px] flex items-center gap-2">
                <span className="badge status-green">On Duty</span>
                Badge: {user?.badge || 'OFC-000'}
              </p>
            </div>
          </div>

          <form className="grid sm:grid-cols-2 gap-8">
            <div>
              <label className="block text-[13px] font-medium text-white/60 mb-2">Full Name</label>
              <input type="text" className="input-field w-full" defaultValue={user?.name || ''} readOnly />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-white/60 mb-2">Badge Number</label>
              <input type="text" className="input-field w-full" defaultValue={user?.badge || ''} readOnly />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-white/60 mb-2">Department</label>
              <input type="text" className="input-field w-full" defaultValue={user?.dept || ''} readOnly />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-white/60 mb-2">Assigned Counter</label>
              <select className="input-field w-full">
                <option>Counter 1</option>
                <option>Counter 2</option>
                <option selected>Counter 3</option>
                <option>Counter 4</option>
              </select>
            </div>
            <div className="sm:col-span-2 mt-4">
              <button type="button" className="btn-primary py-3 px-10">Update Station</button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
