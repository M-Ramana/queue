import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import OfficeCard from './OfficeCard';

export default function OfficePanel({ offices, selectedOffice, onSelectOffice }) {
  const [search, setSearch] = useState('');

  const filteredOffices = useMemo(() => {
    return offices.filter(o => o.name.toLowerCase().includes(search.toLowerCase()) || o.district.toLowerCase().includes(search.toLowerCase()));
  }, [offices, search]);

  return (
    <div className="w-full min-w-0 flex flex-col box-border">
      <h2 className="text-[36px] font-bold text-white mb-8 leading-none tracking-tight">Offices</h2>
      
      <div className="relative mb-6">
        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
        <input 
          type="text" 
          placeholder="Search offices..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full h-14 bg-[#131C2E] border border-white/[0.06] rounded-[16px] pl-12 pr-4 text-[16px] text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors shadow-sm"
        />
      </div>

      <div className="flex flex-col gap-[24px]">
        {filteredOffices.map(o => (
          <OfficeCard 
            key={o.id} 
            office={o} 
            isSelected={selectedOffice?.id === o.id} 
            onClick={() => onSelectOffice(o)} 
          />
        ))}
        {filteredOffices.length === 0 && (
          <p className="text-slate-500 text-[16px] p-4 text-center">No offices found.</p>
        )}
      </div>
    </div>
  );
}
