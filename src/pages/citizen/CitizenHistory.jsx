import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import DataTable from '../../components/shared/DataTable';
import { Calendar } from 'lucide-react';

export default function CitizenHistory() {
  const historyData = [
    { id: 'SRV-001', service: 'Income Certificate', date: '2024-05-12', office: 'Tirunelveli Collectorate', waitTime: '45 mins', status: 'Completed' },
    { id: 'SRV-002', service: 'Community Certificate', date: '2023-11-20', office: 'Tenkasi Taluk Office', waitTime: '30 mins', status: 'Completed' },
    { id: 'SRV-003', service: 'Patta Transfer', date: '2023-08-05', office: 'Tirunelveli Collectorate', waitTime: '1 hr 10 mins', status: 'Completed' },
  ];

  const columns = [
    { key: 'id', label: 'Reference ID', className: 'font-semibold text-white' },
    { key: 'service', label: 'Service Name' },
    { key: 'date', label: 'Date', render: (r) => <div className="flex items-center gap-2"><Calendar size={14} className="text-white/40"/>{r.date}</div> },
    { key: 'office', label: 'Office' },
    { key: 'waitTime', label: 'Wait Time' },
    { key: 'status', label: 'Status', render: (r) => <span className="badge status-green text-[11px]">{r.status}</span> },
  ];

  return (
    <div className="flex">
      <Sidebar role="citizen" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="Service History" 
          subtitle="View your past government services and wait times"
          actions={<button className="btn-secondary text-[13px] py-2.5 px-5">Download Report</button>}
        />
        
        <DataTable 
          columns={columns} 
          data={historyData} 
          placeholder="Search by service or office..." 
        />
      </main>
    </div>
  );
}
