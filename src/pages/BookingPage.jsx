import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Upload, FileText, CheckCircle, X, ChevronRight } from 'lucide-react';
import { QRCodeSVG as QRCode } from 'qrcode.react';

import { offices, departments, allServices } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

import BookingLayout from '../components/booking/BookingLayout';
import Stepper from '../components/booking/Stepper';
import StepHeader from '../components/booking/StepHeader';
import ActionFooter from '../components/booking/ActionFooter';

import BookingGrid from '../components/booking/BookingGrid';
import OfficePanel from '../components/booking/OfficePanel';
import ServicePanel from '../components/booking/ServicePanel';
import SummaryPanel from '../components/booking/SummaryPanel';

const timeSlots = [
  { time: '9:00 AM', available: true, count: 2 },
  { time: '9:30 AM', available: false, count: 0 },
  { time: '10:00 AM', available: true, count: 3 },
  { time: '10:30 AM', available: true, count: 1 },
  { time: '11:00 AM', available: false, count: 0 },
  { time: '11:30 AM', available: true, count: 4 },
  { time: '2:00 PM', available: true, count: 5 },
  { time: '2:30 PM', available: true, count: 3 },
  { time: '3:00 PM', available: false, count: 0 },
  { time: '3:30 PM', available: true, count: 2 },
  { time: '4:00 PM', available: true, count: 6 },
];

const getDates = () => {
  const dates = [];
  const today = new Date();
  for (let i = 1; i <= 10; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const day = d.toLocaleDateString('en-IN', { weekday: 'short' });
    if (day === 'Sun') continue;
    dates.push({
      full: d.toLocaleDateString('en-IN', { year: 'numeric', month: '2-digit', day: '2-digit' }),
      display: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      day,
    });
  }
  return dates;
};

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isLoggedIn, login } = useAppStore();

  const [step, setStep] = useState(1);
  const [selectedOffice, setSelectedOffice] = useState(offices.find(o => o.id === searchParams.get('office')) || offices[0]);
  const [selectedDept, setSelectedDept] = useState(null);
  const [selectedService, setSelectedService] = useState(allServices.find(s => s.id === searchParams.get('service')) || null);

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [uploadedDocs, setUploadedDocs] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);

  const dates = getDates();

  const officeDepts = departments.filter(d => selectedOffice?.departments?.includes(d.id));

  const requiredDocs = selectedService
    ? ['Aadhaar Card (PDF/Image)', 'Ration Card (PDF/Image)', 'Application Form (PDF)', 'Passport Size Photo (JPG)']
    : [];

  const tokenNo = `TN-${new Date().getFullYear()}-${Math.floor(Math.random() * 9000) + 1000}`;

  const canNext = () => {
    if (step === 1) return selectedOffice && selectedService;
    if (step === 2) return selectedDate && selectedSlot;
    if (step === 3) return uploadedDocs.length >= 2;
    if (step === 4) return true;
    return false;
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach(f => {
      if (!uploadedDocs.find(d => d.name === f.name)) {
        setUploadedDocs(prev => [...prev, { name: f.name, size: f.size, status: 'uploaded' }]);
      }
    });
  };

  const handleConfirm = () => {
    if (!isLoggedIn) { login('citizen'); }
    setStep(5);
  };

  const pageVariants = {
    initial: { opacity: 0, y: 15 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -15 }
  };

  return (
    <BookingLayout>
      <Stepper currentStep={step} setStep={setStep} />

      <AnimatePresence mode="wait">

        {/* ── STEP 1: Service Selection ── */}
        {step === 1 && (
          <motion.div key="s1" initial="initial" animate="in" exit="out" variants={pageVariants} transition={{ duration: 0.3 }} className="flex-1 flex flex-col">
            <StepHeader title="Select Office & Service" subtitle="Choose a government office and pick the service you need to book an appointment." />

            <BookingGrid>
              <OfficePanel
                offices={offices}
                selectedOffice={selectedOffice}
                onSelectOffice={(o) => { setSelectedOffice(o); setSelectedService(null); }}
              />
              <ServicePanel
                officeDepts={officeDepts}
                allServices={allServices}
                selectedOffice={selectedOffice}
                selectedDept={selectedDept}
                setSelectedDept={setSelectedDept}
                selectedService={selectedService}
                onSelectService={setSelectedService}
              />
              <SummaryPanel
                selectedOffice={selectedOffice}
                selectedService={selectedService}
                selectedDept={selectedDept}
              />
            </BookingGrid>

            <ActionFooter
              onBack={() => navigate(-1)}
              onNext={() => setStep(2)}
              backLabel="Cancel"
              nextLabel="Continue"
              nextDisabled={!canNext()}
            />
          </motion.div>
        )}

        {/* ── STEP 2: Date & Slot ── */}
        {step === 2 && (
          <motion.div key="s2" initial="initial" animate="in" exit="out" variants={pageVariants} transition={{ duration: 0.3 }} className="flex-1 flex flex-col">
            <StepHeader title="Select Date & Time" subtitle="Choose your preferred appointment date and time slot." />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-[80px] flex-1">
              <div className="lg:col-span-9 flex flex-col">
                <div className="mb-[56px]">
                  <h3 className="text-[22px] font-bold text-white mb-6 flex items-center gap-2"><Calendar size={22} className="text-blue-500" /> Available Dates</h3>
                  <div className="flex gap-4 flex-wrap">
                    {dates.map(d => (
                      <button key={d.full} onClick={() => setSelectedDate(d.full)}
                        className={`flex flex-col items-center justify-center w-[110px] h-[110px] rounded-2xl border transition-all shadow-sm ${selectedDate === d.full
                            ? 'border-blue-500 bg-[#1E40AF]/10 text-blue-400 shadow-[0_4px_20px_rgba(30,64,175,0.15)] -translate-y-1'
                            : 'border-white/[0.06] bg-[#131C2E] text-slate-400 hover:border-white/[0.15] hover:text-white hover:bg-[#1a263d] hover:-translate-y-1'
                          }`}>
                        <span className="text-[14px] font-medium mb-1">{d.day}</span>
                        <span className={`text-[28px] font-bold leading-none mb-1 ${selectedDate === d.full ? 'text-white' : 'text-slate-200'}`}>{d.display.split(' ')[0]}</span>
                        <span className="text-[12px] opacity-80">{d.display.split(' ')[1]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {selectedDate && (
                  <div>
                    <h3 className="text-[22px] font-bold text-white mb-6 flex items-center gap-2"><Clock size={22} className="text-blue-500" /> Available Time Slots</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                      {timeSlots.map(slot => (
                        <button key={slot.time} disabled={!slot.available}
                          onClick={() => setSelectedSlot(slot.time)}
                          className={`h-[80px] px-4 rounded-[16px] border text-[16px] font-medium transition-all flex flex-col items-center justify-center shadow-sm ${!slot.available
                              ? 'border-white/5 text-white/20 cursor-not-allowed bg-[#131C2E]/50'
                              : selectedSlot === slot.time
                                ? 'border-blue-500 bg-[#1E40AF]/10 text-blue-400 shadow-[0_4px_15px_rgba(30,64,175,0.15)] -translate-y-0.5'
                                : 'border-white/[0.06] bg-[#131C2E] text-slate-300 hover:border-white/[0.15] hover:text-white hover:bg-[#1a263d] hover:-translate-y-0.5'
                            }`}>
                          <span className={selectedSlot === slot.time ? 'text-white font-bold' : ''}>{slot.time}</span>
                          {slot.available && <span className="block text-[13px] opacity-70 mt-1">{slot.count} slots left</span>}
                          {!slot.available && <span className="block text-[13px] opacity-50 mt-1">Full</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Summary panel for other steps (can be abstracted later if needed) */}
              <SummaryPanel
                selectedOffice={selectedOffice}
                selectedService={selectedService}
                selectedDept={selectedDept}
              />
            </div>

            <ActionFooter onBack={() => setStep(1)} onNext={() => setStep(3)} backLabel="Back" nextLabel="Continue" nextDisabled={!canNext()} />
          </motion.div>
        )}

        {/* ── STEP 3: Document Upload ── */}
        {step === 3 && (
          <motion.div key="s3" initial="initial" animate="in" exit="out" variants={pageVariants} transition={{ duration: 0.3 }} className="flex-1 flex flex-col">
            <StepHeader title="Upload Documents" subtitle="Upload digital copies of required documents for pre-verification." />

            <div className="mb-[56px] max-w-[1000px] flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-[22px] font-bold text-white mb-6">Required Files</h3>
                  <div className="space-y-4">
                    {requiredDocs.map((doc, i) => {
                      const uploaded = uploadedDocs[i];
                      return (
                        <div key={doc} className={`flex items-center gap-4 p-5 rounded-2xl border transition-colors shadow-sm ${uploaded ? 'border-emerald-500/30 bg-emerald-500/10' : 'border-white/[0.06] bg-[#131C2E]'}`}>
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${uploaded ? 'bg-emerald-500 text-white' : 'bg-white/[0.05] text-slate-500'}`}>
                            {uploaded ? <CheckCircle size={24} strokeWidth={3} /> : <FileText size={24} />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className={`text-[16px] block truncate font-medium ${uploaded ? 'text-emerald-400' : 'text-slate-300'}`}>{doc}</span>
                            {uploaded && <span className="text-slate-400 text-[14px] block truncate mt-1">{uploaded.name}</span>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-[22px] font-bold text-white mb-6">Upload Here</h3>
                  <label
                    onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={e => { e.preventDefault(); setDragOver(false); handleFileUpload({ target: { files: e.dataTransfer.files } }); }}
                    className={`flex flex-col items-center justify-center gap-4 h-[260px] border-2 border-dashed rounded-[24px] cursor-pointer transition-all mb-6 ${dragOver ? 'border-blue-500 bg-[#1E40AF]/10' : 'border-white/[0.15] bg-[#131C2E] hover:border-white/[0.3] hover:bg-[#1a263d]'
                      }`}>
                    <Upload size={48} className={dragOver ? 'text-blue-400' : 'text-slate-500'} />
                    <div className="text-center">
                      <p className="text-white font-semibold text-[18px]">Drag & drop files here</p>
                      <p className="text-slate-400 text-[16px] mt-2">PDF, JPG, PNG — Max 5MB each</p>
                    </div>
                    <span className="px-8 py-3 bg-white/[0.08] text-white rounded-xl text-[16px] font-medium hover:bg-white/[0.15] transition-colors mt-2">Browse Files</span>
                    <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={handleFileUpload} />
                  </label>

                  {uploadedDocs.length > 0 && (
                    <div className="space-y-3">
                      {uploadedDocs.map((f, i) => (
                        <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-[#131C2E] border border-white/[0.06] shadow-sm">
                          <FileText size={20} className="text-blue-400 shrink-0" />
                          <div className="flex-1 min-w-0">
                            <span className="text-slate-200 text-[15px] font-medium block truncate">{f.name}</span>
                            <span className="text-slate-500 text-[13px]">{(f.size / 1024).toFixed(0)} KB</span>
                          </div>
                          <button onClick={() => setUploadedDocs(prev => prev.filter((_, j) => j !== i))}
                            className="w-10 h-10 rounded-full bg-white/[0.05] flex items-center justify-center text-slate-400 hover:text-white hover:bg-red-500 transition-colors">
                            <X size={18} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="text-slate-500 text-[15px] mt-8 flex items-start gap-2">
                    <span className="text-[18px]">🔒</span> Documents are encrypted and shared only with authorized government officers via a secure network.
                  </p>
                </div>
              </div>
            </div>

            <ActionFooter onBack={() => setStep(2)} onNext={() => setStep(4)} backLabel="Back" nextLabel="Continue" nextDisabled={!canNext()} />
          </motion.div>
        )}

        {/* ── STEP 4: Review & Pay ── */}
        {step === 4 && (
          <motion.div key="s4" initial="initial" animate="in" exit="out" variants={pageVariants} transition={{ duration: 0.3 }} className="flex-1 flex flex-col">
            <StepHeader title="Review Appointment" subtitle="Please confirm all details before generating your token." />

            <div className="mb-[56px] max-w-[1000px] flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                {/* Summary */}
                <div className="bg-[#131C2E] rounded-[24px] border border-white/[0.06] p-8 shadow-xl">
                  <h3 className="text-[24px] font-bold text-white mb-8">Booking Summary</h3>
                  <div className="space-y-6">
                    {[
                      { label: 'Office', value: selectedOffice?.name },
                      { label: 'Department', value: selectedDept?.name || 'All Departments' },
                      { label: 'Service', value: selectedService?.name },
                      { label: 'Date', value: selectedDate },
                      { label: 'Time', value: selectedSlot },
                      { label: 'Documents', value: `${uploadedDocs.length} files uploaded` },
                      { label: 'Processing', value: `${selectedService?.days} working days` },
                    ].map(row => (
                      <div key={row.label} className="flex justify-between items-center pb-6 border-b border-white/[0.05] last:border-0 last:pb-0">
                        <span className="text-slate-400 text-[16px]">{row.label}</span>
                        <span className="text-white font-semibold text-[16px] text-right max-w-[60%]">{row.value || '—'}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Fee card */}
                <div>
                  <div className="bg-[#1E40AF]/10 rounded-[24px] border border-blue-500/30 p-8 mb-8 shadow-xl">
                    <h3 className="text-[24px] font-bold text-white mb-8">Payment Details</h3>
                    <div className="space-y-5 text-[16px]">
                      <div className="flex justify-between">
                        <span className="text-blue-200/70">Service Fee</span>
                        <span className="text-white font-medium">₹{selectedService?.fee || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-200/70">Platform Charge</span>
                        <span className="text-white font-medium">₹0</span>
                      </div>
                      <div className="flex justify-between border-t border-blue-500/20 pt-6 mt-6 font-bold">
                        <span className="text-white text-[20px]">Total Amount</span>
                        <span className="text-emerald-400 text-[28px]">₹{selectedService?.fee || 0}</span>
                      </div>
                    </div>

                    {!paymentDone ? (
                      <div className="mt-10">
                        <p className="text-blue-200/70 text-[15px] font-medium mb-4">Select Payment Method</p>
                        <div className="grid grid-cols-2 gap-4">
                          {['UPI', 'Net Banking', 'Credit Card', 'Debit Card'].map(pm => (
                            <button key={pm} onClick={() => setPaymentDone(true)}
                              className="py-4 px-4 rounded-[16px] bg-[#131C2E] hover:bg-[#1a263d] text-white border border-white/[0.06] font-semibold text-[15px] transition-all shadow-sm">
                              {pm}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="mt-10 flex items-center justify-center gap-3 py-5 rounded-[16px] bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[18px] font-bold shadow-sm">
                        <CheckCircle size={24} /> Payment Successful
                      </div>
                    )}
                  </div>
                  <p className="text-slate-500 text-[15px] leading-relaxed">
                    By confirming this booking, you agree to the Terms of Service. Processing times are estimates and may vary based on government holidays.
                  </p>
                </div>
              </div>
            </div>

            <ActionFooter onBack={() => setStep(3)} onNext={handleConfirm} backLabel="Back" nextLabel="Confirm & Pay" nextDisabled={!canNext()} />
          </motion.div>
        )}

        {/* ── STEP 5: Digital Token ── */}
        {step === 5 && (
          <motion.div key="s5" initial="initial" animate="in" exit="out" variants={pageVariants} transition={{ duration: 0.3 }} className="flex-1 flex flex-col">
            <StepHeader title="Booking Confirmed" subtitle="Your digital token has been generated successfully." />

            <div className="mb-[56px] max-w-4xl w-full mx-auto flex-1 flex flex-col items-center">
              <div className="w-full max-w-md bg-white rounded-[32px] overflow-hidden shadow-2xl relative border border-slate-200">
                <div className="bg-[#1E40AF] p-10 text-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3"></div>
                  <CheckCircle size={56} className="text-white mx-auto mb-6 relative z-10" />
                  <p className="text-blue-100 text-[16px] font-medium uppercase tracking-widest mb-2 relative z-10">Digital Token</p>
                  <p className="text-white text-[42px] font-black tracking-tight relative z-10">{tokenNo}</p>
                </div>

                <div className="p-10">
                  <div className="flex justify-center mb-10">
                    <div className="p-5 bg-slate-50 rounded-[20px] border border-slate-100 shadow-sm">
                      <QRCode value={`esarkar.gov.in/token/${tokenNo}`} size={160} fgColor="#0F172A" />
                    </div>
                  </div>

                  <div className="space-y-5">
                    {[
                      { label: 'Service', value: selectedService?.name },
                      { label: 'Date & Time', value: `${selectedDate} | ${selectedSlot}` },
                      { label: 'Office', value: selectedOffice?.name },
                      { label: 'Wait Time', value: `~${selectedOffice?.avgWaitMinutes} mins` },
                    ].map(row => (
                      <div key={row.label} className="flex justify-between border-b border-slate-100 pb-5 last:border-0 last:pb-0">
                        <span className="text-slate-500 text-[16px] font-medium">{row.label}</span>
                        <span className="text-slate-900 text-[16px] font-bold text-right max-w-[60%]">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="absolute top-[260px] left-[-12px] w-6 h-6 bg-[#0B1220] rounded-full shadow-inner"></div>
                <div className="absolute top-[260px] right-[-12px] w-6 h-6 bg-[#0B1220] rounded-full shadow-inner"></div>
                <div className="absolute top-[272px] left-0 w-full border-t-[3px] border-dashed border-slate-200"></div>
              </div>

              <div className="mt-10 p-6 rounded-[20px] bg-orange-500/10 border border-orange-500/20 max-w-md w-full shadow-sm">
                <p className="text-orange-400 text-[16px] leading-relaxed text-center">
                  <strong>Next Step:</strong> Documents will be verified within 2–4 hours.
                  You will receive an SMS when your token is ready for office visit.
                </p>
              </div>
            </div>

            <ActionFooter onBack={() => navigate('/citizen/dashboard')} onNext={() => navigate('/track')} backLabel="Go to Dashboard" nextLabel="Track Live Queue" />
          </motion.div>
        )}
      </AnimatePresence>
    </BookingLayout>
  );
}
