import { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import { UploadCloud, FileText, CheckCircle, Clock } from 'lucide-react';

export default function CitizenDocuments() {
  const [docs] = useState([
    { id: 1, name: 'Aadhaar Card.pdf', type: 'Identity Proof', status: 'verified', date: '2024-01-15' },
    { id: 2, name: 'Income Statement_2023.pdf', type: 'Income Proof', status: 'verified', date: '2024-03-22' },
    { id: 3, name: 'Address_Proof.jpg', type: 'Address Proof', status: 'pending', date: '2024-08-10' },
  ]);

  return (
    <div className="flex">
      <Sidebar role="citizen" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="Document Center" 
          subtitle="Manage your uploaded documents and verifications"
        />

        <div className="grid xl:grid-cols-3 gap-10">
          {/* Upload Area */}
          <div className="xl:col-span-1">
            <div className="glass-card p-10 flex flex-col items-center justify-center text-center border-dashed border-2 border-white/10 hover:border-orange-500/50 transition-colors cursor-pointer group min-h-[300px]">
              <div className="w-16 h-16 rounded-2xl bg-white/05 flex items-center justify-center mb-6 group-hover:bg-orange-500/20 group-hover:text-orange-400 transition-colors">
                <UploadCloud size={32} />
              </div>
              <h3 className="text-[18px] font-bold text-white mb-2">Upload New Document</h3>
              <p className="text-white/40 text-[14px] mb-6">Drag and drop or click to browse</p>
              <button className="btn-primary py-3 px-8 text-[14px]">Select File</button>
            </div>
          </div>

          {/* Document List */}
          <div className="xl:col-span-2 space-y-6">
            <h2 className="text-[20px] font-bold text-white mb-6">Saved Documents</h2>
            {docs.map(doc => (
              <div key={doc.id} className="glass-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-[16px]">{doc.name}</h4>
                    <p className="text-white/40 text-[13px] mt-1">{doc.type} • Uploaded on {doc.date}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  {doc.status === 'verified' ? (
                    <div className="flex items-center gap-2 text-green-400">
                      <CheckCircle size={18} />
                      <span className="text-[14px] font-medium">Verified</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-yellow-400">
                      <Clock size={18} />
                      <span className="text-[14px] font-medium">Pending Review</span>
                    </div>
                  )}
                  <button className="btn-ghost text-[13px] py-2">View</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
