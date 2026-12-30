import { myAppointments } from '../../data/mockData';
import { Calendar, Clock, CheckCircle, AlertCircle, QrCode, Download, ChevronRight, Menu } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import { useAppStore } from '../../store/useAppStore';
import { useNavigate } from 'react-router-dom';
import { QRCodeSVG as QRCode } from 'qrcode.react';
import { useState } from 'react';

export default function CitizenAppointments() {
  const { toggleSidebar } = useAppStore();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const filters = ['all', 'upcoming', 'completed', 'pending-verification'];
  const filtered = filter === 'all' ? myAppointments : myAppointments.filter(a => a.status === filter);

  return (
    <div className="flex">
      <Sidebar role="citizen" />
      <main className="main-content flex-1">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={toggleSidebar} className="p-2 rounded-lg hover:bg-white/05 text-white/60 md:hidden"><Menu size={20} /></button>
          <div>
            <h1 className="text-2xl font-black text-white">My Appointments</h1>
            <p className="text-white/50 text-sm">All your government service appointments</p>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all border ${
                filter === f ? 'bg-orange-500/20 border-orange-500/40 text-orange-400' : 'border-white/10 text-white/50 hover:text-white'
              }`}>
              {f.replace('-', ' ')}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map(apt => (
            <div key={apt.id} className="glass-card p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    apt.status === 'completed' ? 'bg-green-500/15' :
                    apt.status === 'upcoming' ? 'bg-orange-500/15' : 'bg-yellow-500/15'
                  }`}>
                    {apt.status === 'completed' ? <CheckCircle size={22} className="text-green-400" /> :
                     apt.status === 'upcoming' ? <Calendar size={22} className="text-orange-400" /> :
                     <AlertCircle size={22} className="text-yellow-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="text-white font-bold">{apt.service}</h3>
                      <span className={`badge text-xs ${apt.status === 'completed' ? 'status-green' : apt.status === 'upcoming' ? 'bg-orange-500/15 border border-orange-500/40 text-orange-400' : 'status-yellow'}`}>
                        {apt.status.replace('-', ' ')}
                      </span>
                    </div>
                    <p className="text-white/60 text-sm mb-2">{apt.office} · {apt.department}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      <span className="text-white/45 text-xs flex items-center gap-1"><Calendar size={11} /> {apt.date}</span>
                      <span className="text-white/45 text-xs flex items-center gap-1"><Clock size={11} /> {apt.time}</span>
                      <span className="text-white/45 text-xs">{apt.counter}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className={`badge text-xs ${apt.docStatus === 'verified' ? 'status-green' : 'status-yellow'}`}>
                        Docs: {apt.docStatus}
                      </span>
                      <span className={`badge text-xs ${apt.feePaid ? 'status-green' : 'status-red'}`}>
                        Fee: {apt.feePaid ? 'Paid ₹' + apt.fee : 'Unpaid'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* QR + actions */}
                <div className="flex flex-col items-end gap-3 flex-shrink-0">
                  {apt.status !== 'completed' && (
                    <div className="qr-container scale-75 -mr-2">
                      <QRCode value={`esarkar.gov.in/token/${apt.tokenNo}`} size={60} />
                    </div>
                  )}
                  <div className="flex gap-2">
                    {apt.status === 'upcoming' && (
                      <button onClick={() => navigate('/track')} className="btn-blue text-xs py-1.5 px-3">Track Queue</button>
                    )}
                    <button className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1">
                      <Download size={11} /> PDF
                    </button>
                  </div>
                </div>
              </div>

              {/* Token number */}
              <div className="mt-4 pt-3 border-t border-white/07 flex items-center justify-between">
                <span className="text-white/40 text-xs">Token: <span className="text-orange-400 font-bold">{apt.tokenNo}</span></span>
                {apt.status === 'upcoming' && apt.queuePosition !== null && (
                  <span className="text-white/45 text-xs">{apt.queuePosition} persons ahead · Est. {apt.estimatedWait}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
