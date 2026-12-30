import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import { Download } from 'lucide-react';

export default function AdminReports() {
  return (
    <div className="flex">
      <Sidebar role="admin" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="System Reports" 
          subtitle="Generate and download comprehensive state-wide reports" 
        />
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl">
          {[
            { title: 'Office Performance Report', desc: 'Detailed wait times, citizens served, and officer efficiency by office.' },
            { title: 'Citizen Demographics', desc: 'Analytics on citizen registrations, districts, and services availed.' },
            { title: 'Revenue & Fees', desc: 'Financial report based on service fees collected state-wide.' },
            { title: 'SLA Violations', desc: 'List of all services that breached the predefined Service Level Agreements.' }
          ].map((report, i) => (
            <div key={i} className="glass-card p-10 flex flex-col justify-between items-start group hover:border-orange-500/30 transition-colors">
              <div>
                <h3 className="text-[18px] font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">{report.title}</h3>
                <p className="text-white/50 text-[14px] leading-relaxed mb-8">{report.desc}</p>
              </div>
              <button className="btn-secondary py-2.5 px-6 text-[13px] flex items-center gap-2">
                <Download size={14} /> Download PDF
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
