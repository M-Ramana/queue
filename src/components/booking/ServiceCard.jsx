import { Clock, ChevronRight } from 'lucide-react';

export default function ServiceCard({ service, isSelected, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full max-w-full min-w-0 box-border h-[80px] px-[20px] rounded-[16px] flex items-center justify-between text-left transition-all border group shadow-sm border-l-4 overflow-hidden ${
        isSelected 
          ? 'bg-[#1E40AF]/10 border-white/[0.06] border-l-[#1E40AF] shadow-[0_4px_15px_rgba(30,64,175,0.15)]' 
          : 'bg-[#131C2E] border-white/[0.06] border-l-transparent hover:border-l-blue-500 hover:bg-[#1a263d] hover:-translate-y-0.5 hover:shadow-lg'
      }`}
    >
      <div className="flex items-center gap-5 min-w-0 flex-1 pr-4">
        <div className={`w-12 h-12 rounded-[12px] flex items-center justify-center text-[24px] shrink-0 transition-colors ${isSelected ? 'bg-[#1E40AF] text-white' : 'bg-white/[0.04] group-hover:bg-white/[0.08]'}`}>
          {service.icon}
        </div>
        <div className="flex flex-col justify-center min-w-0 flex-1">
          <h3 className={`text-[17px] font-bold leading-tight mb-1 truncate transition-colors ${isSelected ? 'text-blue-400' : 'text-slate-200 group-hover:text-white'}`}>
            {service.name}
          </h3>
          <p className="text-[14px] text-slate-500 flex items-center gap-1.5 font-medium truncate">
            <Clock size={14} className="shrink-0" /> <span className="truncate">{service.days} Days Processing</span>
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-5 shrink-0">
        <span className="text-[17px] font-bold text-slate-200">
          ₹{service.fee}
        </span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
          isSelected ? 'bg-blue-600 text-white' : 'bg-white/[0.05] text-slate-400 group-hover:bg-white/[0.1] group-hover:text-white'
        }`}>
          <ChevronRight size={18} />
        </div>
      </div>
    </button>
  );
}
