import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import DataTable from '../../components/shared/DataTable';

export default function OfficerCompleted() {
  const completed = [
    { id: 'TN-1538', citizen: 'Murugan K.', service: 'Income Certificate', time: '09:12 AM', duration: '12 mins' },
    { id: 'TN-1539', citizen: 'Priya S.', service: 'Community Certificate', time: '09:45 AM', duration: '15 mins' },
    { id: 'TN-1540', citizen: 'Ramesh P.', service: 'Residence Certificate', time: '10:14 AM', duration: '14 mins' },
  ];

  const columns = [
    { key: 'id', label: 'Token No.', className: 'font-semibold text-white' },
    { key: 'citizen', label: 'Citizen Name' },
    { key: 'service', label: 'Service Provided' },
    { key: 'time', label: 'Completion Time' },
    { key: 'duration', label: 'Service Duration', className: 'text-white/60' },
  ];

  return (
    <div className="flex">
      <Sidebar role="officer" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="Completed Services" 
          subtitle="Log of all services completed at your counter today"
        />
        <DataTable columns={columns} data={completed} placeholder="Search records..." />
      </main>
    </div>
  );
}
