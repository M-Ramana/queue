import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import DataTable from '../../components/shared/DataTable';

export default function OfficerDocuments() {
  const docs = [
    { id: 'DOC-901', name: 'Aadhaar Card.pdf', citizen: 'Karthik B.', token: 'TN-1542', status: 'Pending Review' },
    { id: 'DOC-902', name: 'Income Proof.jpg', citizen: 'Karthik B.', token: 'TN-1542', status: 'Pending Review' },
    { id: 'DOC-889', name: 'Ration Card.pdf', citizen: 'Lalitha R.', token: 'TN-1541', status: 'Verified' },
  ];

  const columns = [
    { key: 'id', label: 'Doc ID', className: 'font-semibold text-white' },
    { key: 'name', label: 'File Name', className: 'text-orange-400' },
    { key: 'citizen', label: 'Citizen Name' },
    { key: 'token', label: 'Related Token' },
    { key: 'status', label: 'Status', render: (r) => (
      <span className={`badge text-[11px] ${r.status === 'Verified' ? 'status-green' : 'status-yellow'}`}>
        {r.status}
      </span>
    )},
  ];

  return (
    <div className="flex">
      <Sidebar role="officer" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="Document Verification" 
          subtitle="Review and approve uploaded documents for active tokens"
        />
        <DataTable columns={columns} data={docs} placeholder="Search by Citizen or Token..." />
      </main>
    </div>
  );
}
