import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import { useAppStore } from '../../store/useAppStore';

export default function CitizenSettings() {
  const { darkMode, toggleDarkMode, language, setLanguage } = useAppStore();

  return (
    <div className="flex">
      <Sidebar role="citizen" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader title="Settings" subtitle="App preferences and notifications" />
        
        <div className="max-w-3xl space-y-8">
          <div className="glass-card p-10">
            <h3 className="text-[18px] font-bold text-white mb-6 border-b border-white/05 pb-4">Preferences</h3>
            
            <div className="flex items-center justify-between py-4 border-b border-white/05">
              <div>
                <p className="text-white font-medium text-[15px]">Dark Mode</p>
                <p className="text-white/40 text-[13px] mt-1">Switch between light and dark themes</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={darkMode} onChange={toggleDarkMode} />
                <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
              </label>
            </div>

            <div className="flex items-center justify-between py-4 border-b border-white/05">
              <div>
                <p className="text-white font-medium text-[15px]">Language</p>
                <p className="text-white/40 text-[13px] mt-1">Select your preferred language</p>
              </div>
              <select className="input-field w-40" value={language} onChange={(e) => setLanguage(e.target.value)}>
                <option value="en">English</option>
                <option value="ta">தமிழ் (Tamil)</option>
                <option value="hi">हिंदी (Hindi)</option>
              </select>
            </div>
          </div>

          <div className="glass-card p-10">
            <h3 className="text-[18px] font-bold text-white mb-6 border-b border-white/05 pb-4">Notifications</h3>
            
            <div className="flex items-center justify-between py-4 border-b border-white/05">
              <div>
                <p className="text-white font-medium text-[15px]">SMS Alerts</p>
                <p className="text-white/40 text-[13px] mt-1">Receive queue updates via SMS</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
              </label>
            </div>

            <div className="flex items-center justify-between py-4">
              <div>
                <p className="text-white font-medium text-[15px]">Email Reports</p>
                <p className="text-white/40 text-[13px] mt-1">Get service completion certificates via email</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
              </label>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
