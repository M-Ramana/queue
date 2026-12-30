import { QRCodeSVG } from 'qrcode.react';
import Sidebar from '../../components/Sidebar';
import PageHeader from '../../components/shared/PageHeader';
import { Download } from 'lucide-react';

export default function CitizenTokens() {
  const tokens = [
    { id: 'TN-2024-1542', service: 'Income Certificate', office: 'Tirunelveli Collectorate', date: '2024-08-15', time: '10:30 AM', status: 'active', counter: 3 },
    { id: 'TN-2024-1899', service: 'Learner License', office: 'Tirunelveli RTO', date: '2024-08-20', time: '11:00 AM', status: 'upcoming', counter: 'TBD' }
  ];

  return (
    <div className="flex">
      <Sidebar role="citizen" />
      <main className="main-content flex-1 min-w-0">
        <PageHeader 
          title="My Digital Tokens" 
          subtitle="View and download your service appointment tokens"
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {tokens.map(token => (
            <div key={token.id} className="glass-card overflow-hidden">
              <div className={`px-8 py-5 border-b border-white/07 flex justify-between items-center ${token.status === 'active' ? 'bg-orange-500/10' : ''}`}>
                <span className="text-white font-bold text-[18px]">{token.id}</span>
                <span className={`badge text-[12px] ${token.status === 'active' ? 'status-green' : 'status-yellow'}`}>
                  {token.status}
                </span>
              </div>
              
              <div className="p-8 flex flex-col items-center">
                <div className="bg-white p-4 rounded-xl mb-6">
                  <QRCodeSVG value={token.id} size={140} level="H" />
                </div>
                
                <div className="w-full space-y-4">
                  <div>
                    <p className="text-white/40 text-[12px] uppercase tracking-wider mb-1">Service</p>
                    <p className="text-white font-semibold text-[15px]">{token.service}</p>
                  </div>
                  <div>
                    <p className="text-white/40 text-[12px] uppercase tracking-wider mb-1">Location</p>
                    <p className="text-white font-semibold text-[15px]">{token.office}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-white/40 text-[12px] uppercase tracking-wider mb-1">Date & Time</p>
                      <p className="text-white font-semibold text-[15px]">{token.date} <br/><span className="text-orange-400">{token.time}</span></p>
                    </div>
                    <div>
                      <p className="text-white/40 text-[12px] uppercase tracking-wider mb-1">Counter</p>
                      <p className="text-white font-semibold text-[20px]">{token.counter}</p>
                    </div>
                  </div>
                </div>

                <button className="btn-secondary w-full mt-8 flex items-center justify-center gap-2">
                  <Download size={16} /> Download PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
