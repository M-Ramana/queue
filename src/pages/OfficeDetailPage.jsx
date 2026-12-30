import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Star, Users, ChevronRight, Calendar } from 'lucide-react';
import { offices, departments, allServices } from '../data/mockData';

const statusConfig = {
  green: { label: 'Open · Fast', color: '#06D6A0', bg: 'rgba(6,214,160,0.15)' },
  moderate: { label: 'Open · Moderate', color: '#FFD60A', bg: 'rgba(255,214,10,0.15)' },
  heavy: { label: 'Open · Heavy Traffic', color: '#EF233C', bg: 'rgba(239,35,60,0.15)' },
};

export default function OfficeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const office = offices.find(o => o.id === id) || offices[0];
  const officeDepts = departments.filter(d => office.departments?.includes(d.id));
  const officeServices = allServices.filter(s => office.services?.includes(s.id));
  const status = statusConfig[office.status] || statusConfig.green;

  return (
    <div className="page-wrap py-12">
      <div className="content-container--narrow">
        {/* Office hero card */}
        <div className="glass-card overflow-hidden mb-6">
          <div className="h-48 relative" style={{ background: 'linear-gradient(135deg, #0F3460 0%, #16213E 100%)' }}>
            <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-20">🏛️</div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-4 left-6 right-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{ background: status.bg, color: status.color, border: `1px solid ${status.color}40` }}>
                  <span className="w-1.5 h-1.5 rounded-full inline-block mr-1.5 animate-pulse" style={{ background: status.color }} />
                  {status.label}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black text-white">{office.name}</h1>
              <p className="text-white/60 text-sm">{office.type}</p>
            </div>
          </div>

          <div className="p-6 grid md:grid-cols-2 gap-6">
            {/* Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-orange-400 mt-0.5 flex-shrink-0" />
                <span className="text-white/70 text-sm">{office.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-orange-400 flex-shrink-0" />
                <span className="text-white/70 text-sm">{office.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-orange-400 flex-shrink-0" />
                <span className="text-white/70 text-sm">{office.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock size={16} className="text-orange-400 flex-shrink-0" />
                <span className="text-white/70 text-sm">{office.workingHours} · {office.workingDays}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Current Queue', value: office.currentQueue, color: '#FF6B35' },
                { label: "Today's Visitors", value: office.todayVisitors, color: '#1a56db' },
                { label: 'Avg Wait Time', value: `${office.avgWaitMinutes} min`, color: '#06D6A0' },
                { label: 'Rating', value: `${office.rating} ★`, color: '#FFD60A' },
              ].map(s => (
                <div key={s.label} className="stat-card p-4 rounded-xl"
                  style={{ borderTop: `2px solid ${s.color}` }}>
                  <p className="text-2xl font-black text-white mb-0.5">{s.value}</p>
                  <p className="text-white/45 text-xs">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="mx-6 mb-6">
            <div className="map-placeholder h-36">
              <div className="text-center">
                <div className="text-4xl mb-2">🗺️</div>
                <p className="text-white/50 text-sm">
                  {office.name}<br />
                  <span className="text-xs">{office.lat?.toFixed(4)}°N, {office.lng?.toFixed(4)}°E</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Departments */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Available Departments</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {officeDepts.map(d => (
              <button key={d.id} onClick={() => navigate(`/book?office=${office.id}&dept=${d.id}`)}
                className="glass-card p-5 text-left group">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{d.icon}</span>
                  <span className="text-white font-semibold text-sm">{d.name}</span>
                </div>
                <p className="text-white/45 text-xs">{allServices.filter(s => d.services?.includes(s.id)).length} services available</p>
                <div className="flex items-center gap-1 mt-3 opacity-0 group-hover:opacity-100 transition-opacity text-orange-400 text-xs font-semibold">
                  Book Appointment <ChevronRight size={12} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Services list */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">All Services at this Office</h2>
          <div className="glass-card overflow-hidden">
            <table className="gov-table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Department</th>
                  <th>Processing Time</th>
                  <th>Fee</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {officeServices.map(s => (
                  <tr key={s.id}>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{s.icon}</span>
                        <span className="font-medium">{s.name}</span>
                      </div>
                    </td>
                    <td><span className="text-white/60">{s.dept}</span></td>
                    <td><span className="text-white/60">{s.days} days</span></td>
                    <td><span className="text-green-400 font-semibold">₹{s.fee}</span></td>
                    <td>
                      <button onClick={() => navigate(`/book?office=${office.id}&service=${s.id}`)}
                        className="btn-blue text-xs py-1.5 px-3 flex items-center gap-1">
                        <Calendar size={11} /> Book
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Book CTA */}
        <div className="text-center">
          <button onClick={() => navigate(`/book?office=${office.id}`)} className="btn-primary text-base py-3 px-10">
            Book Appointment at this Office
          </button>
        </div>
      </div>
    </div>
  );
}
