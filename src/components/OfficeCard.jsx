import { Clock, MapPin, Star, Users, Zap, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const statusConfig = {
  green:    { label: 'Fast',     color: '#06D6A0', bg: 'rgba(6,214,160,0.12)',   border: 'rgba(6,214,160,0.35)',   dot: 'bg-emerald-400', wait: '< 20 mins' },
  moderate: { label: 'Moderate', color: '#FFD60A', bg: 'rgba(255,214,10,0.12)',  border: 'rgba(255,214,10,0.35)',  dot: 'bg-yellow-400',  wait: '20–45 mins' },
  heavy:    { label: 'Heavy',    color: '#EF233C', bg: 'rgba(239,35,60,0.12)',   border: 'rgba(239,35,60,0.35)',   dot: 'bg-red-400',     wait: '45+ mins' },
};

const officeEmojis = {
  collectorate: '🏛️', passport: '🛂', rto: '🚗', municipality: '🏢', default: '🏢',
};

export default function OfficeCard({ office }) {
  const navigate = useNavigate();
  const status = statusConfig[office.status] || statusConfig.green;
  const emoji = officeEmojis[office.image] || officeEmojis.default;

  return (
    <div className="glass-card overflow-hidden group flex flex-col">
      {/* ── Hero image area ── */}
      <div className="h-44 relative overflow-hidden flex-shrink-0"
        style={{ background: 'linear-gradient(150deg, #0d2040 0%, #112236 100%)' }}>
        {/* Decorative glow orb */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-[100px] opacity-20 group-hover:opacity-30 transition-opacity duration-500 select-none">
            {emoji}
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

        {/* Badges row */}
        <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
          <span className="px-3 py-1.5 rounded-full text-[11px] font-semibold bg-black/40 text-white/75 border border-white/12 backdrop-blur-sm">
            {office.type}
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold backdrop-blur-sm"
            style={{ background: status.bg, border: `1px solid ${status.border}`, color: status.color }}>
            <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${status.dot}`} />
            {status.label}
          </span>
        </div>

        {/* Bottom info strip */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-1.5">
            <Zap size={12} style={{ color: status.color }} />
            <span className="text-[12px] font-semibold" style={{ color: status.color }}>
              {status.wait} estimated wait
            </span>
          </div>
        </div>
      </div>

      {/* ── Content area ── */}
      <div className="p-6 flex flex-col flex-1">
        {/* Title */}
        <h3 className="text-white font-bold text-[15px] leading-snug mb-2 line-clamp-2">
          {office.name}
        </h3>

        {/* Address */}
        <div className="flex items-start gap-2 mb-4">
          <MapPin size={13} className="text-white/35 mt-0.5 flex-shrink-0" />
          <p className="text-white/45 text-[13px] leading-relaxed line-clamp-1">{office.address}</p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/04 border border-white/07">
            <Clock size={13} className="text-blue-400 flex-shrink-0" />
            <div>
              <p className="text-white text-[12px] font-semibold leading-tight">{office.workingHours.split('–')[0].trim()}</p>
              <p className="text-white/35 text-[10px]">Opens</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/04 border border-white/07">
            <Users size={13} className="text-orange-400 flex-shrink-0" />
            <div>
              <p className="text-white text-[12px] font-semibold leading-tight">{office.currentQueue}</p>
              <p className="text-white/35 text-[10px]">In Queue</p>
            </div>
          </div>
        </div>

        {/* Footer row */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/07">
          <div className="flex items-center gap-1.5">
            <Star size={14} className="text-yellow-400 fill-yellow-400" />
            <span className="text-white font-bold text-[14px]">{office.rating}</span>
            <span className="text-white/35 text-[12px]">/ 5.0</span>
          </div>
          <button
            onClick={() => navigate(`/office/${office.id}`)}
            className="btn-primary py-2.5 px-5 text-[13px] flex items-center gap-2">
            Book Now
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
