import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import DataTable from '../../components/shared/DataTable';
import { Plus } from 'lucide-react';

export default function AdminOffices() {
  const offices = [
    { id: 'OFF-001', name: 'Tirunelveli Collectorate', district: 'Tirunelveli', type: 'Collectorate', status: 'Active' },
    { id: 'OFF-002', name: 'Tirunelveli RTO', district: 'Tirunelveli', type: 'RTO', status: 'Active' },
    { id: 'OFF-003', name: 'Tenkasi Taluk Office', district: 'Tenkasi', type: 'Taluk Office', status: 'Maintenance' },
  ];

  const columns = [
    { key: 'id', label: 'Office ID', className: 'font-semibold text-white' },
    { key: 'name', label: 'Office Name', className: 'text-orange-400 font-medium' },
    { key: 'district', label: 'District' },
    { key: 'type', label: 'Type' },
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
          title="Government Offices" 
          subtitle="Manage all government branches and locations"
          actions={
            <button className="btn-primary text-[13px] py-2.5 px-5 flex items-center gap-2">
              <Plus size={16} /> Add New Office
            </button>
          }
        />
        <DataTable columns={columns} data={offices} placeholder="Search by name or district..." />
      </main>
    </div>
  );
}
