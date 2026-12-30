import { MapPin, Clock, ChevronRight } from 'lucide-react';

export default function OfficeCard({ office, isSelected, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full max-w-full min-w-0 box-border h-[116px] p-[16px] rounded-[16px] flex flex-col text-left transition-all border shadow-sm group relative overflow-hidden ${
        isSelected 
          ? 'bg-[#1E40AF]/10 border-[#1E40AF] shadow-[0_8px_20px_rgba(30,64,175,0.15)]' 
          : 'bg-[#131C2E] border-white/[0.06] hover:border-white/[0.15] hover:bg-[#1a263d] hover:shadow-lg'
      }`}
    >
      <div className="flex items-start justify-between w-full h-full min-w-0">
        <div className="flex items-center gap-4 h-full min-w-0 flex-1 pr-2">
          <div className={`w-14 h-14 rounded-[12px] flex items-center justify-center text-[28px] shrink-0 transition-colors ${isSelected ? 'bg-[#1E40AF] text-white' : 'bg-white/[0.05]'}`}>
            🏛️
          </div>
          <div className="flex flex-col justify-center h-full min-w-0 flex-1">
            <h3 className={`text-[17px] font-bold leading-tight mb-1.5 truncate transition-colors ${isSelected ? 'text-blue-400' : 'text-slate-200 group-hover:text-white'}`}>
              {office.name}
            </h3>
            <div className="flex items-center gap-4 text-[13px] text-slate-500 font-medium truncate">
              <span className="flex items-center gap-1 shrink-0"><MapPin size={14} /> <span className="truncate">{office.district}</span></span>
              <span className="flex items-center gap-1 shrink-0"><Clock size={14} /> {office.avgWaitMinutes} mins wait</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-end justify-between h-full shrink-0">
          <div className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 ${
            office.status === 'green' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
            office.status === 'moderate' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
          }`}>
            <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${
              office.status === 'green' ? 'bg-emerald-500' :
              office.status === 'moderate' ? 'bg-yellow-500' : 'bg-red-500'
            }`} />
            {office.status === 'green' ? 'Available' : office.status === 'moderate' ? 'Busy' : 'Full'}
          </div>
          <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${isSelected ? 'text-blue-400' : 'text-slate-600 group-hover:text-slate-300'}`}>
            <ChevronRight size={16} />
          </div>
        </div>
      </div>
    </button>
  );
}
