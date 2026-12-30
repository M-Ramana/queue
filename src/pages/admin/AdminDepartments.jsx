import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import DataTable from '../../components/shared/DataTable';
import { Plus } from 'lucide-react';

export default function AdminDepartments() {
  const depts = [
    { id: 'DEPT-01', name: 'Revenue Department', head: 'Mr. V. Subramaniam', offices: 45, status: 'Active' },
    { id: 'DEPT-02', name: 'Transport Department', head: 'Mrs. K. Lakshmi', offices: 32, status: 'Active' },
    { id: 'DEPT-03', name: 'Civil Registration', head: 'Mr. S. Ramesh', offices: 120, status: 'Active' },
  ];

  const columns = [
    { key: 'id', label: 'Dept ID', className: 'font-semibold text-white' },
    { key: 'name', label: 'Department Name', className: 'text-orange-400 font-medium' },
    { key: 'head', label: 'Department Head' },
    { key: 'offices', label: 'Total Offices' },
    { key: 'status', label: 'Status', render: (r) => <span className="badge status-green text-[11px]">{r.status}</span> },
  ];

  return (
    <div className="flex">
      <Sidebar role="admin" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="Departments" 
          subtitle="Manage operational departments across offices"
          actions={
            <button className="btn-primary text-[13px] py-2.5 px-5 flex items-center gap-2">
              <Plus size={16} /> Add Department
            </button>
          }
        />
        <DataTable columns={columns} data={depts} placeholder="Search departments..." />
      </main>
    </div>
  );
}
