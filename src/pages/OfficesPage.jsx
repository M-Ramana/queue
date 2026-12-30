import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Filter, SlidersHorizontal, Navigation } from 'lucide-react';
import { offices, states } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';
import OfficeCard from '../components/OfficeCard';

const officeTypes = ['All', 'District Collectorate', 'Passport Office', 'Regional Transport Office', 'Municipal Corporation'];
const statusFilters = ['All', 'Fast (Green)', 'Moderate (Yellow)', 'Heavy (Red)'];

export default function OfficesPage() {
  const { selectedDistrict, selectedState } = useAppStore();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [districtFilter, setDistrictFilter] = useState(selectedDistrict || 'All');
  const [sortBy, setSortBy] = useState('wait'); // wait | rating | queue

  const filteredOffices = offices.filter(o => {
    const matchSearch = o.name.toLowerCase().includes(search.toLowerCase()) ||
      o.address.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'All' || o.type === typeFilter;
    const matchDistrict = districtFilter === 'All' || o.district === districtFilter;
    const matchStatus = statusFilter === 'All' ||
      (statusFilter === 'Fast (Green)' && o.status === 'green') ||
      (statusFilter === 'Moderate (Yellow)' && o.status === 'moderate') ||
      (statusFilter === 'Heavy (Red)' && o.status === 'heavy');
    return matchSearch && matchType && matchDistrict && matchStatus;
  }).sort((a, b) => {
    if (sortBy === 'wait') return a.avgWaitMinutes - b.avgWaitMinutes;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'queue') return a.currentQueue - b.currentQueue;
    return 0;
  });

  const allDistricts = [...new Set(offices.map(o => o.district))];

  return (
    <div className="page-wrap py-12">
      <div className="content-container">
        {/* Header */}
        <div className="mb-8">
          <p className="section-label">Live Status</p>
          <h1 className="text-3xl font-black text-white mb-2">Government Offices</h1>
          <p className="text-white/50">
            {filteredOffices.length} offices found
            {districtFilter !== 'All' && ` in ${districtFilter}`}
          </p>
        </div>

        {/* Filters row */}
        <div className="glass-card p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search */}
            <div className="flex items-center gap-2 flex-1 gov-input px-3">
              <Search size={15} className="text-white/40" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search offices by name or location…"
                className="bg-transparent border-none outline-none text-white text-sm flex-1 placeholder-white/35 py-0" />
            </div>

            {/* District */}
            <select value={districtFilter} onChange={e => setDistrictFilter(e.target.value)}
              className="gov-input w-auto text-sm">
              <option value="All">All Districts</option>
              {allDistricts.map(d => <option key={d} value={d}>{d}</option>)}
            </select>

            {/* Type */}
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
              className="gov-input w-auto text-sm">
              {officeTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>

            {/* Status */}
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
              className="gov-input w-auto text-sm">
              {statusFilters.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            {/* Sort */}
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              className="gov-input w-auto text-sm">
              <option value="wait">Sort: Shortest Wait</option>
              <option value="rating">Sort: Highest Rating</option>
              <option value="queue">Sort: Fewest in Queue</option>
            </select>
          </div>

          {/* Quick district filters */}
          <div className="flex flex-wrap gap-2 mt-3">
            {['All', ...allDistricts].map(d => (
              <button key={d} onClick={() => setDistrictFilter(d)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${districtFilter === d
                    ? 'bg-orange-500/20 border-orange-500/50 text-orange-400'
                    : 'bg-white/04 border-white/10 text-white/50 hover:text-white'
                  }`}>
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Status legend */}
        <div className="flex items-center gap-4 mb-6">
          {[
            { status: 'green', label: 'Fast (< 20 min)', color: '#06D6A0' },
            { status: 'moderate', label: 'Moderate (20–45 min)', color: '#FFD60A' },
            { status: 'heavy', label: 'Heavy (45+ min)', color: '#EF233C' },
          ].map(s => (
            <div key={s.status} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ background: s.color }} />
              <span className="text-white/50 text-xs">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Office grid */}
        {filteredOffices.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredOffices.map(o => <OfficeCard key={o.id} office={o} />)}
          </div>
        ) : (
          <div className="text-center py-20 glass-card">
            <div className="text-5xl mb-4">🏢</div>
            <p className="text-white font-bold text-lg mb-2">No offices found</p>
            <p className="text-white/50 text-sm">Try adjusting your filters or search term</p>
          </div>
        )}
      </div>
    </div>
  );
}
