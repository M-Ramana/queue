import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import DataTable from '../../components/shared/DataTable';
import { Plus } from 'lucide-react';

export default function AdminServices() {
  const services = [
    { id: 'SRV-01', name: 'Income Certificate', dept: 'Revenue Department', fee: '₹60', sla: '15 Days', status: 'Active' },
    { id: 'SRV-02', name: 'Community Certificate', dept: 'Revenue Department', fee: '₹60', sla: '15 Days', status: 'Active' },
    { id: 'SRV-03', name: 'Learner License', dept: 'Transport Department', fee: '₹150', sla: 'Same Day', status: 'Active' },
  ];

  const columns = [
    { key: 'id', label: 'Service ID', className: 'font-semibold text-white' },
    { key: 'name', label: 'Service Name', className: 'text-orange-400 font-medium' },
    { key: 'dept', label: 'Department' },
    { key: 'fee', label: 'Fee' },
    { key: 'sla', label: 'SLA' },
    { key: 'status', label: 'Status', render: (r) => <span className="badge status-green text-[11px]">{r.status}</span> },
  ];

  return (
    <div className="flex">
      <Sidebar role="admin" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="Government Services" 
          subtitle="Manage services, fees, and SLAs"
          actions={
            <button className="btn-primary text-[13px] py-2.5 px-5 flex items-center gap-2">
              <Plus size={16} /> Add Service
            </button>
          }
        />
        <DataTable columns={columns} data={services} placeholder="Search services..." />
      </main>
    </div>
  );
}
