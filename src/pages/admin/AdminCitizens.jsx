import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import DataTable from '../../components/shared/DataTable';
import { Download } from 'lucide-react';

export default function AdminCitizens() {
  const citizens = [
    { aadhar: '****-****-4521', name: 'Karthik Balasubramanian', phone: '+91-9876543210', district: 'Tirunelveli', services: 5, status: 'Verified' },
    { aadhar: '****-****-8892', name: 'Lalitha R.', phone: '+91-9876543211', district: 'Tenkasi', services: 2, status: 'Verified' },
    { aadhar: '****-****-1104', name: 'Murugan K.', phone: '+91-9876543212', district: 'Thoothukudi', services: 1, status: 'Pending KYC' },
  ];

  const columns = [
    { key: 'aadhar', label: 'Aadhaar (Masked)', className: 'font-semibold text-white' },
    { key: 'name', label: 'Citizen Name', className: 'text-orange-400 font-medium' },
    { key: 'phone', label: 'Phone No.' },
    { key: 'district', label: 'District' },
    { key: 'services', label: 'Services Availed' },
    { key: 'status', label: 'KYC Status', render: (r) => (
      <span className={`badge text-[11px] ${r.status === 'Verified' ? 'status-green' : 'status-yellow'}`}>
        {r.status}
      </span>
    )},
  ];

  return (
    <div className="flex">
      <Sidebar role="admin" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="Citizens Registry" 
          subtitle="View registered citizens and KYC statuses"
          actions={
            <button className="btn-secondary text-[13px] py-2.5 px-5 flex items-center gap-2">
              <Download size={16} /> Export Data
            </button>
          }
        />
        <DataTable columns={columns} data={citizens} placeholder="Search by name, phone or Aadhaar..." />
      </main>
    </div>
  );
}
