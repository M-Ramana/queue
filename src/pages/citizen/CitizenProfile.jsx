import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import { User, Mail, Phone, MapPin } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function CitizenProfile() {
  const { user } = useAppStore();

  return (
    <div className="flex">
      <Sidebar role="citizen" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader title="My Profile" subtitle="Manage your personal information and contact details" />
        
        <div className="glass-card max-w-4xl p-10">
          <div className="flex items-center gap-8 mb-10 pb-10 border-b border-white/05">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-orange-500 to-yellow-500 flex items-center justify-center text-3xl font-black text-white shadow-lg">
              {user?.avatar || 'KB'}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">{user?.name || 'Karthik Balasubramanian'}</h2>
              <p className="text-white/50 text-[15px] flex items-center gap-2">
                <span className="badge bg-green-500/20 text-green-400 border-green-500/30">Verified Citizen</span>
                Aadhaar: {user?.aadhar || '****-****-4521'}
              </p>
            </div>
          </div>

          <form className="grid sm:grid-cols-2 gap-8">
            <div>
              <label className="block text-[13px] font-medium text-white/60 mb-2 flex items-center gap-2"><User size={14}/> Full Name</label>
              <input type="text" className="input-field w-full" defaultValue={user?.name || 'Karthik Balasubramanian'} />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-white/60 mb-2 flex items-center gap-2"><Phone size={14}/> Phone Number</label>
              <input type="text" className="input-field w-full" defaultValue={user?.phone || '+91-9876543210'} />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-white/60 mb-2 flex items-center gap-2"><Mail size={14}/> Email Address</label>
              <input type="email" className="input-field w-full" defaultValue={user?.email || 'karthik.b@gmail.com'} />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-white/60 mb-2 flex items-center gap-2"><MapPin size={14}/> District</label>
              <select className="input-field w-full">
                <option>Tirunelveli</option>
                <option>Chennai</option>
                <option>Coimbatore</option>
              </select>
            </div>
            <div className="sm:col-span-2 mt-4">
              <button type="button" className="btn-primary py-3 px-10">Save Changes</button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
