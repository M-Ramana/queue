import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function OfficerReports() {
  const data = [
    { day: 'Mon', count: 45 },
    { day: 'Tue', count: 52 },
    { day: 'Wed', count: 38 },
    { day: 'Thu', count: 65 },
    { day: 'Fri', count: 48 },
  ];

  return (
    <div className="flex">
      <Sidebar role="officer" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="My Reports" 
          subtitle="Performance analytics and service logs"
        />

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 glass-card p-10">
            <h2 className="text-[18px] font-bold text-white mb-8">Weekly Citizens Served</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data}>
                <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.4)' }} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.4)' }} />
                <Tooltip contentStyle={{ backgroundColor: '#0b1a30', borderColor: 'rgba(255,255,255,0.1)' }} />
                <Bar dataKey="count" fill="#FF6B35" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card p-10 flex flex-col justify-center items-center text-center">
            <h2 className="text-[18px] font-bold text-white mb-2">Average Service Time</h2>
            <p className="text-[48px] font-black text-orange-400 mb-2">8.2<span className="text-[20px] text-white/50"> min</span></p>
            <p className="text-white/40 text-[14px]">Excellent performance! You are 15% faster than the department average.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
