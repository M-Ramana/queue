import { FileText, Clock } from 'lucide-react';

export default function SummaryPanel({ selectedOffice, selectedService, selectedDept }) {
  return (
    <div className="hidden lg:flex w-full min-w-0 flex-col box-border">
      <h2 className="text-[36px] font-bold text-white mb-8 leading-none tracking-tight">Summary</h2>
      <div className="sticky top-[140px] bg-[#131C2E] border border-white/[0.06] rounded-[24px] p-8 shadow-xl flex flex-col min-h-[300px]">
        
        {!selectedOffice && !selectedService ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-10 opacity-60">
            <div className="w-16 h-16 rounded-full bg-white/[0.05] flex items-center justify-center mb-4">
              <FileText size={24} className="text-slate-400" />
            </div>
            <p className="text-[16px] font-medium text-white mb-2">Ready to begin</p>
            <p className="text-[14px] text-slate-400 max-w-[200px]">Select an office and a service to see your summary.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="pb-5 border-b border-white/[0.06]">
              <div className="flex items-center gap-2 mb-2 text-slate-500">
                <span className="text-[16px]">🏛️</span>
                <p className="text-[12px] font-bold uppercase tracking-wider">Government Office</p>
              </div>
              <p className={`text-[16px] font-semibold ${selectedOffice ? 'text-slate-200' : 'text-slate-600'}`}>
                {selectedOffice ? selectedOffice.name : 'Not selected'}
              </p>
            </div>
            
            <div className="pb-5 border-b border-white/[0.06]">
              <div className="flex items-center gap-2 mb-2 text-slate-500">
                <FileText size={16} />
                <p className="text-[12px] font-bold uppercase tracking-wider">Service</p>
              </div>
              <p className={`text-[16px] font-semibold ${selectedService ? 'text-slate-200' : 'text-slate-600'}`}>
                {selectedService ? selectedService.name : 'Not selected'}
              </p>
            </div>

            {selectedService && (
              <div className="pb-5 border-b border-white/[0.06]">
                <div className="flex items-center gap-2 mb-2 text-slate-500">
                  <span className="text-[16px]">{selectedDept?.icon || '📁'}</span>
                  <p className="text-[12px] font-bold uppercase tracking-wider">Department</p>
                </div>
                <p className="text-[16px] font-semibold text-slate-200">{selectedService.dept}</p>
              </div>
            )}

            {selectedService && (
              <div className="flex justify-between items-center pb-2">
                <div className="flex items-center gap-2 text-slate-400 font-medium">
                  <Clock size={16} />
                  <p className="text-[14px]">Wait Time</p>
                </div>
                <p className="text-[16px] font-bold text-slate-200">~{selectedOffice?.avgWaitMinutes} Mins</p>
              </div>
            )}
            
            {selectedService && (
              <div className="flex justify-between items-center pt-3 border-t border-white/[0.06]">
                <p className="text-[14px] text-slate-400 font-medium">Total Fee</p>
                <p className="text-[26px] font-black text-emerald-400">₹{selectedService.fee}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
