import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import DataTable from '../../components/shared/DataTable';
import { Plus } from 'lucide-react';

export default function AdminOfficers() {
  const officers = [
    { badge: 'OFC-001', name: 'V. Subramaniam', dept: 'Revenue', office: 'Tirunelveli Collectorate', role: 'Senior Clerk', status: 'Active' },
    { badge: 'OFC-002', name: 'K. Lakshmi', dept: 'Transport', office: 'Tirunelveli RTO', role: 'RTO Officer', status: 'Active' },
    { badge: 'OFC-003', name: 'S. Ramesh', dept: 'Civil Reg.', office: 'Tenkasi Taluk Office', role: 'Registrar', status: 'On Leave' },
  ];

  const columns = [
    { key: 'badge', label: 'Badge No.', className: 'font-semibold text-white' },
    { key: 'name', label: 'Officer Name', className: 'text-orange-400 font-medium' },
    { key: 'dept', label: 'Department' },
    { key: 'office', label: 'Office' },
    { key: 'role', label: 'Role' },
    { key: 'status', label: 'Status', render: (r) => (
      <span className={`badge text-[11px] ${r.status === 'Active' ? 'status-green' : 'status-yellow'}`}>
        {r.status}
      </span>
    )},
  ];

  return (
    <div className="flex">
      <Sidebar role="admin" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="Officers Management" 
          subtitle="Manage officer accounts and assignments"
          actions={
            <button className="btn-primary text-[13px] py-2.5 px-5 flex items-center gap-2">
              <Plus size={16} /> Add Officer
            </button>
          }
        />
        <DataTable columns={columns} data={officers} placeholder="Search by name or badge..." />
      </main>
    </div>
  );
}
