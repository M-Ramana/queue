import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';

const roles = [
  {
    role: 'citizen',
    title: 'Citizen Portal',
    subtitle: 'Book appointments, track queue, upload documents',
    icon: '👤',
    color: '#1a56db',
    gradient: 'from-blue-900/60 to-indigo-900/30',
    border: 'border-blue-500/30',
    features: ['Service-first booking', 'Digital token & QR', 'Live queue tracking', 'Document upload', 'Geo-location offices'],
    to: '/citizen/dashboard',
  },
  {
    role: 'officer',
    title: 'Officer Portal',
    subtitle: 'Manage counter, call tokens, verify documents',
    icon: '🏛️',
    color: '#06D6A0',
    gradient: 'from-green-900/50 to-teal-900/30',
    border: 'border-green-500/30',
    features: ['Counter management', 'Call / Skip / Complete', 'Walk-in token generation', 'Document verification', 'Activity logs'],
    to: '/officer/dashboard',
  },
  {
    role: 'admin',
    title: 'Admin Portal',
    subtitle: 'Manage offices, officers, analytics, reports',
    icon: '⚙️',
    color: '#FF6B35',
    gradient: 'from-orange-900/50 to-red-900/30',
    border: 'border-orange-500/30',
    features: ['State-wide analytics', 'Officer performance', 'Live queue monitor', 'Department management', 'Broadcast notifications'],
    to: '/admin/dashboard',
  },
];

export default function DemoSelectPage() {
  const { login } = useAppStore();
  const navigate = useNavigate();

  const handleSelect = (role, to) => {
    login(role);
    navigate(to);
  };

  return (
    <div className="page-wrap bg-hero-gradient flex flex-col items-center justify-center px-4 py-12">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
        <div className="hero-badge mb-4 inline-flex">🎯 Interactive Demo</div>
        <h1 className="text-4xl font-black text-white mb-2">Select Your Portal</h1>
        <p className="text-white/55 text-lg">Choose a role to explore the e-Sarkar system</p>
      </motion.div>

      <div className="grid sm:grid-cols-3 gap-6 max-w-5xl w-full">
        {roles.map((r, i) => (
          <motion.button key={r.role} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }}
            onClick={() => handleSelect(r.role, r.to)}
            className={`glass-card p-7 text-left group hover:border-opacity-60 border ${r.border} transition-all hover:scale-105`}>
            {/* Icon */}
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${r.gradient} flex items-center justify-center text-4xl mb-5 border ${r.border} group-hover:scale-110 transition-transform`}>
              {r.icon}
            </div>

            <h2 className="text-xl font-black text-white mb-1">{r.title}</h2>
            <p className="text-white/50 text-sm mb-5 leading-relaxed">{r.subtitle}</p>

            {/* Features list */}
            <div className="space-y-2 mb-5">
              {r.features.map(f => (
                <div key={f} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: `${r.color}20`, border: `1px solid ${r.color}40` }}>
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: r.color }} />
                  </div>
                  <span className="text-white/60 text-xs">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/08">
              <span className="text-sm font-semibold" style={{ color: r.color }}>Enter Portal</span>
              <div className="w-8 h-8 rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform"
                style={{ background: `${r.color}15`, border: `1px solid ${r.color}30` }}>
                <span style={{ color: r.color }}>→</span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        className="text-white/30 text-sm mt-8">
        All data shown is for demonstration purposes only.
      </motion.p>
    </div>
  );
}
