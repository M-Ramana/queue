import { useState } from 'react';
import { feedbackData, myAppointments } from '../../data/mockData';
import { Star, Send, Menu } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import { useAppStore } from '../../store/useAppStore';

export default function CitizenFeedback() {
  const { toggleSidebar } = useAppStore();
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [selectedApt, setSelectedApt] = useState(myAppointments[1]?.id);

  const handleSubmit = () => {
    if (rating === 0) return;
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setRating(0); setComment(''); }, 3000);
  };

  return (
    <div className="flex">
      <Sidebar role="citizen" />
      <main className="main-content flex-1">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={toggleSidebar} className="p-2 rounded-lg hover:bg-white/05 text-white/60 md:hidden"><Menu size={20} /></button>
          <div>
            <h1 className="text-2xl font-black text-white">Feedback & Rating</h1>
            <p className="text-white/50 text-sm">Rate your service experience</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Submit feedback form */}
          <div className="glass-card p-6">
            <h2 className="text-white font-bold mb-4">Submit Feedback</h2>

            <div className="mb-4">
              <label className="text-white/60 text-sm mb-2 block">Select Appointment</label>
              <select value={selectedApt} onChange={e => setSelectedApt(e.target.value)} className="gov-input text-sm">
                {myAppointments.map(a => (
                  <option key={a.id} value={a.id}>{a.service} — {a.date}</option>
                ))}
              </select>
            </div>

            <div className="mb-5">
              <label className="text-white/60 text-sm mb-3 block">Your Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(s => (
                  <button key={s}
                    onMouseEnter={() => setHovered(s)}
                    onMouseLeave={() => setHovered(0)}
                    onClick={() => setRating(s)}
                    className="text-4xl transition-transform hover:scale-125">
                    <Star size={36}
                      className={s <= (hovered || rating) ? 'fill-yellow-400 text-yellow-400' : 'text-white/20'}
                    />
                  </button>
                ))}
              </div>
              <p className="text-white/40 text-sm mt-2">
                {rating === 5 ? 'Excellent! 🌟' : rating === 4 ? 'Very Good 👍' : rating === 3 ? 'Average 😐' : rating === 2 ? 'Poor 😕' : rating === 1 ? 'Very Poor 😢' : 'Tap to rate'}
              </p>
            </div>

            <div className="mb-4">
              <label className="text-white/60 text-sm mb-2 block">Comments</label>
              <textarea value={comment} onChange={e => setComment(e.target.value)}
                placeholder="Share your experience with this service…"
                rows={4}
                className="gov-input resize-none" />
            </div>

            {submitted ? (
              <div className="p-4 rounded-xl bg-green-500/15 border border-green-500/30 text-center text-green-400 font-semibold">
                ✅ Thank you! Your feedback has been submitted.
              </div>
            ) : (
              <button onClick={handleSubmit} className="btn-primary w-full flex items-center justify-center gap-2">
                <Send size={15} /> Submit Feedback
              </button>
            )}
          </div>

          {/* Recent feedback from others */}
          <div className="glass-card overflow-hidden">
            <div className="px-5 py-4 border-b border-white/07">
              <h2 className="text-white font-bold">Recent Feedback from Citizens</h2>
            </div>
            <div className="divide-y divide-white/05">
              {feedbackData.map(f => (
                <div key={f.id} className="p-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-white font-semibold text-sm">{f.citizen}</p>
                    <div className="flex">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={12}
                          className={s <= f.rating ? 'fill-yellow-400 text-yellow-400' : 'text-white/15'}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-white/55 text-sm leading-relaxed">"{f.comment}"</p>
                  <p className="text-white/30 text-xs mt-1.5">{f.service} · {f.office} · {f.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
