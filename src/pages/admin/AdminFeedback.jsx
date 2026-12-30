import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import { feedbackData } from '../../data/mockData';

export default function AdminFeedback() {
  return (
    <div className="flex">
      <Sidebar role="admin" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader title="Citizen Feedback" subtitle="Review ratings and comments from citizens" />
        
        <div className="glass-card max-w-5xl overflow-hidden">
          <div className="divide-y divide-white/05">
            {feedbackData.map(f => (
              <div key={f.id} className="p-10 hover:bg-white/02 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-white font-bold text-[18px]">{f.citizen}</p>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(s => (
                      <span key={s} className={`text-[16px] ${s <= f.rating ? 'star-filled' : 'star-empty'}`}>★</span>
                    ))}
                  </div>
                </div>
                <p className="text-white/70 text-[15px] leading-relaxed mb-4">"{f.comment}"</p>
                <div className="flex gap-4 text-white/40 text-[13px]">
                  <span>Service: <strong className="text-white/60 font-medium">{f.service}</strong></span>
                  <span>Office: <strong className="text-white/60 font-medium">{f.office}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
