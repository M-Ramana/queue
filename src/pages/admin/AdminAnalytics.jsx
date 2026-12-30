import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AdminAnalytics() {
  const data = [
    { month: 'Jan', online: 4000, walkin: 2400 },
    { month: 'Feb', online: 3000, walkin: 1398 },
    { month: 'Mar', online: 2000, walkin: 9800 },
    { month: 'Apr', online: 2780, walkin: 3908 },
    { month: 'May', online: 1890, walkin: 4800 },
    { month: 'Jun', online: 2390, walkin: 3800 },
  ];

  return (
    <div className="flex">
      <Sidebar role="admin" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader title="Advanced Analytics" subtitle="Deep dive into system usage and trends" />
        
        <div className="glass-card p-10 max-w-5xl">
          <h2 className="text-[18px] font-bold text-white mb-8">Booking Trends (Online vs Walk-in)</h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)' }} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.4)' }} />
              <Tooltip contentStyle={{ backgroundColor: '#0b1a30', borderColor: 'rgba(255,255,255,0.1)' }} />
              <Line type="monotone" dataKey="online" stroke="#1a56db" strokeWidth={3} activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="walkin" stroke="#FF6B35" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </main>
    </div>
  );
}
