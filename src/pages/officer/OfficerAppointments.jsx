import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import DataTable from '../../components/shared/DataTable';

export default function OfficerAppointments() {
  const appointments = [
    { id: 'APT-101', name: 'Suresh V.', date: '2024-08-30', slot: '10:00 AM', service: 'Patta Transfer', status: 'Scheduled' },
    { id: 'APT-102', name: 'Anitha C.', date: '2024-08-30', slot: '11:30 AM', service: 'Income Certificate', status: 'Scheduled' },
    { id: 'APT-103', name: 'Ravi Kumar', date: '2024-08-30', slot: '02:00 PM', service: 'Nativity Certificate', status: 'Scheduled' },
  ];

  const columns = [
    { key: 'id', label: 'Booking ID', className: 'font-semibold text-white' },
    { key: 'name', label: 'Applicant Name' },
    { key: 'service', label: 'Service' },
    { key: 'date', label: 'Date' },
    { key: 'slot', label: 'Time Slot', className: 'text-orange-400 font-medium' },
    { key: 'status', label: 'Status', render: (r) => <span className="badge status-yellow text-[11px]">{r.status}</span> },
  ];

  return (
    <div className="flex">
      <Sidebar role="officer" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="Scheduled Appointments" 
          subtitle="Pre-booked slots requiring verification"
        />
        <DataTable columns={columns} data={appointments} placeholder="Search appointments..." />
      </main>
    </div>
  );
}
