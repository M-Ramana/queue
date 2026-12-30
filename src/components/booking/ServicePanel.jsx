import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import ServiceCard from './ServiceCard';

export default function ServicePanel({ 
  officeDepts, 
  allServices, 
  selectedOffice, 
  selectedDept, 
  setSelectedDept, 
  selectedService, 
  onSelectService 
}) {
  const [search, setSearch] = useState('');

  const filteredServices = useMemo(() => {
    let srvs = selectedDept
      ? allServices.filter(s => selectedDept.services?.includes(s.id))
      : allServices.filter(s => selectedOffice?.services?.includes(s.id));
    
    if (search) {
      srvs = srvs.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
    }
    return srvs;
  }, [allServices, selectedDept, selectedOffice, search]);

  return (
    <div className="w-full min-w-0 flex flex-col box-border">
      <h2 className="text-[36px] font-bold text-white mb-8 leading-none tracking-tight">Services</h2>

      {/* Search Input (Now moved ABOVE filters to match OfficePanel vertical alignment) */}
      <div className="relative mb-6">
        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
        <input 
          type="text" 
          placeholder="Search services..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full h-14 bg-[#131C2E] border border-white/[0.06] rounded-[16px] pl-12 pr-4 text-[16px] text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors shadow-sm"
        />
      </div>

      {/* Department Filters - Single Horizontal Row */}
      <div className="mb-[40px] overflow-hidden">
        <div className="flex flex-nowrap overflow-x-auto no-scrollbar gap-[16px] pb-2">
          <button 
            onClick={() => setSelectedDept(null)}
            className={`h-[40px] px-[20px] rounded-full font-semibold text-[14px] flex items-center justify-center transition-all border shadow-sm shrink-0 ${
              !selectedDept ? 'bg-blue-600 border-blue-500 text-white' : 'bg-[#131C2E] border-white/[0.06] text-slate-400 hover:bg-[#1a263d] hover:text-white'
            }`}
          >
            All Departments
          </button>
          {officeDepts.map(d => (
            <button 
              key={d.id} 
              onClick={() => setSelectedDept(d)}
              className={`h-[40px] px-[20px] rounded-full font-semibold text-[14px] flex items-center justify-center gap-2 transition-all border shadow-sm shrink-0 ${
                selectedDept?.id === d.id ? 'bg-blue-600 border-blue-500 text-white' : 'bg-[#131C2E] border-white/[0.06] text-slate-400 hover:bg-[#1a263d] hover:text-white'
              }`}
            >
              <span className="text-[16px] leading-none">{d.icon}</span> {d.name}
            </button>
          ))}
        </div>
      </div>

      {/* Services List */}
      <div className="grid grid-cols-1 gap-[20px]">
        {filteredServices.map(s => (
          <ServiceCard 
            key={s.id} 
            service={s} 
            isSelected={selectedService?.id === s.id} 
            onClick={() => onSelectService(s)} 
          />
        ))}
        {filteredServices.length === 0 && (
          <div className="h-[96px] flex items-center justify-center border border-dashed border-white/[0.1] rounded-[16px] text-slate-500">
            No services found.
          </div>
        )}
      </div>
    </div>
  );
}
