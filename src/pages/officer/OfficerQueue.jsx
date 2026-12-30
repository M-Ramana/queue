import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import DataTable from '../../components/shared/DataTable';

export default function OfficerQueue() {
  const queueData = [
    { token: 'TN-1538', name: 'Murugan K.', service: 'Income Certificate', time: '9:00 AM', status: 'Completed' },
    { token: 'TN-1539', name: 'Priya S.', service: 'Community Certificate', time: '9:30 AM', status: 'Completed' },
    { token: 'TN-1540', name: 'Ramesh P.', service: 'Residence Certificate', time: '10:00 AM', status: 'Completed' },
    { token: 'TN-1541', name: 'Lalitha R.', service: 'Nativity Certificate', time: '10:30 AM', status: 'Serving' },
    { token: 'TN-1542', name: 'Karthik B.', service: 'Income Certificate', time: '11:00 AM', status: 'Waiting' },
    { token: 'TN-1543', name: 'Meena D.', service: 'Community Certificate', time: '11:30 AM', status: 'Waiting' },
  ];

  const columns = [
    { key: 'token', label: 'Token No.', className: 'font-semibold text-white' },
    { key: 'name', label: 'Citizen Name' },
    { key: 'service', label: 'Requested Service' },
    { key: 'time', label: 'Time' },
    { key: 'status', label: 'Status', render: (r) => (
      <span className={`badge text-[11px] ${
        r.status === 'Completed' ? 'status-green' : 
        r.status === 'Serving' ? 'status-yellow' : 'bg-white/10 text-white'
      }`}>{r.status}</span>
    )},
  ];

  return (
    <div className="flex">
      <Sidebar role="officer" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="Today's Queue" 
          subtitle="Manage all citizens waiting at your counter"
          actions={<button className="btn-secondary text-[13px] py-2.5 px-5">Export List</button>}
        />
        <DataTable columns={columns} data={queueData} placeholder="Search by token or name..." />
      </main>
    </div>
  );
}
