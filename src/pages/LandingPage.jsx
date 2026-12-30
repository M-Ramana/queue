import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, MapPin, Navigation, ArrowRight, ChevronRight, Star, Clock,
  Users, CheckCircle, ChevronDown, Building2, Calendar, Upload,
  Smartphone, Activity, FileText, ShieldCheck, TrendingUp,
  Play, Mail, Phone, Map, Globe, Shield, Zap, QrCode
} from 'lucide-react';
import { states, feedbackData } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

const popularServicesData = [
  { id: 's7', name: 'Passport', desc: 'Fresh or renewal of passport', time: '14 Days', icon: <Globe size={28} className="text-blue-500" /> },
  { id: 's10', name: 'Driving License', desc: 'New license or renewal', time: '7 Days', icon: <Activity size={28} className="text-emerald-500" /> },
  { id: 's1', name: 'Income Certificate', desc: 'Official proof of income', time: '5 Days', icon: <FileText size={28} className="text-orange-500" /> },
  { id: 's14', name: 'Birth Certificate', desc: 'Newborn registration', time: '3 Days', icon: <Users size={28} className="text-purple-500" /> },
  { id: 's2', name: 'Community Certificate', desc: 'Caste and community proof', time: '7 Days', icon: <Shield size={28} className="text-pink-500" /> },
  { id: 's12', name: 'RC Transfer', desc: 'Vehicle ownership transfer', time: '10 Days', icon: <TrendingUp size={28} className="text-yellow-500" /> },
  { id: 's17', name: 'Business Registration', desc: 'Register a new enterprise', time: '15 Days', icon: <Building2 size={28} className="text-indigo-500" /> },
  { id: 's6', name: 'Patta Transfer', desc: 'Land ownership records', time: '20 Days', icon: <Map size={28} className="text-cyan-500" /> },
];

const features = [
  { icon: <Clock size={32} />, title: 'No More Waiting', desc: 'Skip the long queues by booking your specific time slot online.' },
  { icon: <Calendar size={32} />, title: 'Book Online', desc: 'Schedule appointments 24/7 from the comfort of your home.' },
  { icon: <Smartphone size={32} />, title: 'Digital Token', desc: 'Get a QR-coded digital token on your phone instantly.' },
  { icon: <Activity size={32} />, title: 'Live Queue Tracking', desc: 'Monitor the live queue status of your office in real-time.' },
  { icon: <Upload size={32} />, title: 'Document Upload', desc: 'Upload documents beforehand for faster verification.' },
  { icon: <ShieldCheck size={32} />, title: 'Government Verified', desc: 'A secure, official platform powered by Digital India.' },
];

const departments = [
  { name: 'Revenue Department', count: '12 Services', icon: <FileText size={28} /> },
  { name: 'Transport Department', count: '8 Services', icon: <Activity size={28} /> },
  { name: 'Municipality', count: '15 Services', icon: <Building2 size={28} /> },
  { name: 'Police & Security', count: '5 Services', icon: <ShieldCheck size={28} /> },
  { name: 'Electricity Board', count: '6 Services', icon: <Zap size={28} /> },
  { name: 'Water Board', count: '4 Services', icon: <Map size={28} /> },
  { name: 'Education', count: '9 Services', icon: <Users size={28} /> },
  { name: 'Healthcare', count: '11 Services', icon: <TrendingUp size={28} /> },
];

const faqs = [
  { q: 'How do I book an appointment?', a: 'Simply search for your required service, select a nearby office, choose an available date and time slot, upload the necessary documents, and confirm your booking. You will instantly receive a digital token.' },
  { q: 'Is it mandatory to upload documents online?', a: 'Yes, uploading documents online helps our officers verify them in advance, drastically reducing your waiting time at the office.' },
  { q: 'Can I track my queue position from home?', a: 'Absolutely. Use our Track Token feature to see exactly which token is currently being served and your estimated wait time.' },
  { q: 'What happens if I miss my time slot?', a: 'If you arrive late, your token will be placed in a buffer queue. You will still be served the same day, but you may have to wait longer.' },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const { setSelectedState, selectedState, setUserLocation } = useAppStore();
  const [serviceSearch, setServiceSearch] = useState('');
  const [detecting, setDetecting] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const detectLocation = () => {
    setDetecting(true);
    setTimeout(() => {
      setUserLocation({ lat: 13.0827, lng: 80.2707 });
      setDetecting(false);
      navigate('/offices?geo=true');
    }, 1000);
  };

  const fadeUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const containerClass = "max-w-[1440px] w-full mx-auto px-5 sm:px-10 md:px-16 lg:px-20";

  return (
    <div className="bg-[#020617] min-h-screen text-slate-200 selection:bg-blue-500/30 font-sans overflow-x-hidden">

      {/* ══════════════════════════════════════════
          1. HERO SECTION
      ══════════════════════════════════════════ */}
      <section className="relative min-h-[800px] flex items-center pt-[100px]">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] pointer-events-none mix-blend-overlay"></div>

        <div className={containerClass}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

            {/* Left Content (6 columns) */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md self-start">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-[15px] font-semibold text-white/90 tracking-wide uppercase">Digital India Initiative</span>
              </div>

              <h1 className="text-[52px] lg:text-[68px] font-black text-white leading-[1.1] tracking-tight mb-8">
                Government Services <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-500">
                  Without Waiting.
                </span>
              </h1>

              <p className="text-[20px] text-slate-400 leading-relaxed mb-12 max-w-xl font-light">
                Book appointments online. Upload documents. Track live queues.
                Receive digital tokens. Visit offices only at your scheduled time.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-5">
                <button onClick={() => navigate('/book')} className="h-14 w-full sm:w-auto px-10 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-semibold text-[18px] transition-all flex items-center justify-center gap-3 group shadow-lg shadow-blue-500/25">
                  Book Appointment <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button onClick={() => navigate('/services')} className="h-14 w-full sm:w-auto px-10 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-semibold text-[18px] transition-all flex items-center justify-center border border-white/10">
                  Explore Services
                </button>
              </div>
            </motion.div>

            {/* Right Illustration (6 columns) */}
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="lg:col-span-6 relative hidden lg:flex items-center justify-center">
              {/* Outer mock kiosk screen container */}
              <div className="w-full max-w-xl bg-[#0f172a]/80 border border-white/10 rounded-[32px] p-8 backdrop-blur-xl shadow-[0_32px_64px_rgba(0,0,0,0.5)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-36 h-36 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>
                
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-6">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <h3 className="text-white font-bold text-[16px]">Smart Kiosk Live Queue</h3>
                  </div>
                  <span className="text-slate-500 text-[13px] font-mono">ID: OFF-001</span>
                </div>

                {/* Now Serving */}
                <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 mb-6 flex items-center justify-between">
                  <div>
                    <span className="text-slate-400 text-[13px] font-medium block mb-1">NOW SERVING</span>
                    <span className="text-[44px] font-black text-white leading-none tracking-tight">C-142</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500 text-[13px] block">DEPARTMENT</span>
                    <span className="text-orange-400 font-semibold text-[15px]">Revenue Dept</span>
                  </div>
                </div>

                {/* Grid counters status */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { counter: 'Counter 1', token: 'C-142', status: 'Active', color: 'text-emerald-400' },
                    { counter: 'Counter 2', token: 'A-089', status: 'Active', color: 'text-blue-400' },
                    { counter: 'Counter 3', token: '--', status: 'Paused', color: 'text-slate-500' }
                  ].map((c, i) => (
                    <div key={i} className="bg-white/[0.02] border border-white/5 rounded-xl p-4 text-center">
                      <p className="text-slate-500 text-[12px] mb-1 font-medium">{c.counter}</p>
                      <p className={`text-[18px] font-bold ${c.color} mb-1`}>{c.token}</p>
                      <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">{c.status}</span>
                    </div>
                  ))}
                </div>

                {/* Next up queue list */}
                <div>
                  <h4 className="text-white font-semibold text-[14px] mb-3">UPCOMING QUEUE</h4>
                  <div className="space-y-2">
                    {[
                      { token: 'C-143', name: 'Income Certificate', wait: '2 mins', status: 'Ready' },
                      { token: 'A-090', name: 'Driving License', wait: '5 mins', status: 'Waiting' }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-3.5 bg-white/[0.01] border border-white/5 rounded-xl hover:bg-white/[0.03] transition-colors">
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-white bg-white/5 px-2.5 py-1 rounded-lg text-[13px]">{item.token}</span>
                          <span className="text-[13px] text-slate-300 font-medium">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-slate-500 text-[12px]"><Clock size={12} className="inline mr-1" />{item.wait}</span>
                          <span className="text-[11px] font-bold text-orange-400 uppercase tracking-wider bg-orange-500/10 px-2 py-0.5 rounded-full">{item.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Back decorative glowing element */}
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          2. FLOATING SEARCH CARD
      ══════════════════════════════════════════ */}
      <section className="mt-[120px] mb-[60px] relative z-20">
        <div className={containerClass}>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-[#0f172a]/90 border border-white/10 rounded-[32px] p-6 shadow-[0_24px_50px_rgba(0,0,0,0.4)] backdrop-blur-xl flex flex-col md:flex-row items-center gap-5">

            <div className="flex-1 w-full flex items-center gap-4 px-6 h-16 bg-white/5 rounded-2xl border border-white/5">
              <Search size={24} className="text-slate-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search for Income Certificate, Driving License..."
                className="w-full bg-transparent border-none outline-none text-white placeholder-slate-500 text-[18px]"
                value={serviceSearch}
                onChange={(e) => setServiceSearch(e.target.value)}
              />
            </div>

            <div className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-4">
              <div className="relative w-full sm:w-[220px]">
                <select
                  className="w-full h-16 bg-white/5 border border-white/5 outline-none text-slate-300 text-[16px] px-6 rounded-2xl appearance-none cursor-pointer hover:bg-white/10 transition-colors"
                  value={selectedState || ''}
                  onChange={(e) => setSelectedState(e.target.value)}
                >
                  <option value="" className="bg-[#0f172a]">Select State</option>
                  {states.map(s => <option key={s.id} value={s.name} className="bg-[#0f172a]">{s.name}</option>)}
                </select>
                <ChevronDown size={20} className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>

              <button onClick={detectLocation} className="w-full sm:w-16 h-16 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-2xl text-slate-300 hover:text-white transition-colors flex-shrink-0 border border-white/5" title="Use Current Location">
                <Navigation size={24} className={detecting ? "animate-spin text-blue-400" : ""} />
              </button>

              <button onClick={() => navigate('/offices')} className="w-full sm:w-auto h-16 px-10 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-semibold text-[18px] transition-colors flex items-center justify-center shadow-lg shadow-blue-500/20">
                Search
              </button>
            </div>
          </motion.div>
        </div>
      </section>



      {/* ══════════════════════════════════════════
          3. STATISTICS / ANALYTICS
      ══════════════════════════════════════════ */}
      <section className="mb-[120px]">
        <div className={containerClass}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Government Offices', value: '248+', icon: <Building2 size={24} />, text: 'Across all states' },
              { label: 'Citizens Served', value: '2.8M', icon: <Users size={24} />, text: 'Active users monthly' },
              { label: 'Avg Wait Saved', value: '1.5 hrs', icon: <Clock size={24} />, text: 'Per appointment' },
              { label: 'Success Rate', value: '98.5%', icon: <CheckCircle size={24} />, text: 'Service completion' },
            ].map((stat, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className="flex flex-col bg-[#0f172a] border border-white/5 rounded-3xl p-8 hover:bg-[#1e293b] transition-colors h-[220px]">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-blue-400 mb-6">
                  {stat.icon}
                </div>
                <h3 className="text-[40px] font-bold text-white leading-none mb-2">{stat.value}</h3>
                <p className="text-[18px] font-medium text-slate-300 mb-1">{stat.label}</p>
                <p className="text-[14px] text-slate-500">{stat.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          4. POPULAR SERVICES
      ══════════════════════════════════════════ */}
      <section className="mb-[120px]">
        <div className={containerClass}>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-3xl">
              <h2 className="text-[48px] font-bold text-white mb-6 leading-tight">Quick Popular Services</h2>
              <p className="text-[20px] text-slate-400 leading-relaxed">Book an appointment for our most requested services in under 2 minutes. Skip the hassle, get it done faster.</p>
            </div>
            <button onClick={() => navigate('/services')} className="h-12 px-6 flex items-center gap-3 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-2xl font-medium transition-colors text-[16px]">
              View All Services <ArrowRight size={20} />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularServicesData.map((service, i) => (
              <motion.div key={i} variants={fadeUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} className="group p-8 rounded-3xl bg-[#0f172a] border border-white/5 hover:bg-[#1e293b] transition-colors cursor-pointer flex flex-col h-[260px]" onClick={() => navigate(`/book?service=${service.id}`)}>
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="text-[24px] font-bold text-white mb-3">{service.name}</h3>
                <p className="text-[16px] text-slate-400 mb-6 flex-1 leading-relaxed">{service.desc}</p>

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[14px] font-medium text-slate-500 flex items-center gap-2"><Clock size={16} /> {service.time}</span>
                  <span className="text-[16px] font-semibold text-blue-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">Book Now <ChevronRight size={18} /></span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          5. WHY CITIZENS LOVE E-SARKAR
      ══════════════════════════════════════════ */}
      <section className="mb-[120px]">
        <div className={containerClass}>
          <div className="text-center max-w-4xl mx-auto mb-20">
            <h2 className="text-[48px] font-bold text-white mb-6 leading-tight">Why Citizens Love e-Sarkar</h2>
            <p className="text-[20px] text-slate-400 leading-relaxed">We've redesigned the entire government service experience from the ground up, focusing on speed, transparency, and simplicity.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className="flex flex-col items-start bg-[#0f172a] rounded-3xl p-9 h-full">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-8">{f.icon}</div>
                <h3 className="text-[24px] font-bold text-white mb-4">{f.title}</h3>
                <p className="text-[18px] text-slate-400 leading-relaxed">{f.desc || f.receive}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          6. HOW IT WORKS (HORIZONTAL TIMELINE)
      ══════════════════════════════════════════ */}
      <section id="how-it-works" className="mb-[120px]">
        <div className={containerClass}>
          <div className="text-center mb-24 max-w-4xl mx-auto">
            <h2 className="text-[48px] font-bold text-white mb-6 leading-tight">How It Works</h2>
            <p className="text-[20px] text-slate-400 leading-relaxed">A simple, transparent process from start to finish.</p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className="hidden lg:block absolute top-[50px] left-[5%] right-[5%] h-[2px] bg-white/5">
              <motion.div
                initial={{ width: "0%" }} whileInView={{ width: "100%" }} viewport={{ once: true }} transition={{ duration: 1.5, ease: "easeInOut" }}
                className="h-full bg-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-4 relative z-10">
              {[
                { step: 1, title: 'Choose Service', icon: <Search size={32} /> },
                { step: 2, title: 'Select Office', icon: <MapPin size={32} /> },
                { step: 3, title: 'Pick Date & Time', icon: <Calendar size={32} /> },
                { step: 4, title: 'Get Digital Token', icon: <Smartphone size={32} /> },
                { step: 5, title: 'Visit & Complete', icon: <CheckCircle size={32} /> },
              ].map((item, i) => (
                <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1 }} className="flex flex-col items-center text-center">
                  <div className="w-[100px] h-[100px] rounded-full bg-[#0f172a] flex items-center justify-center text-blue-400 mb-8 relative z-10">
                    {item.icon}
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-blue-600 text-white text-[14px] font-bold flex items-center justify-center border-4 border-[#020617]">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="text-[18px] font-bold text-white">{item.title}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          7. LIVE QUEUE DASHBOARD PREVIEW
      ══════════════════════════════════════════ */}
      <section className="mb-[120px]">
        <div className={containerClass}>
          <div className="bg-[#0f172a] rounded-[40px] p-10 lg:p-20 border border-white/5 overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div {...fadeUp} className="max-w-xl">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-red-500/10 text-red-400 text-[16px] font-semibold mb-8">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
                  Live Tracking
                </div>
                <h2 className="text-[48px] font-bold text-white mb-8 leading-tight">
                  Know exactly when it's your turn.
                </h2>
                <p className="text-[20px] text-slate-400 mb-10 leading-relaxed">
                  Stop waiting in crowded waiting rooms. Our live dashboard shows the current token being served and your estimated wait time in real-time. We'll even text you when it's time to head over.
                </p>
                <ul className="space-y-6 mb-12">
                  {['Real-time queue updates', 'Estimated wait time calculations', 'Counter availability status', 'SMS alerts 15 minutes before'].map((text, i) => (
                    <li key={i} className="flex items-center gap-4 text-slate-300 text-[18px]">
                      <CheckCircle size={24} className="text-emerald-400 flex-shrink-0" /> {text}
                    </li>
                  ))}
                </ul>
                <button onClick={() => navigate('/track')} className="h-12 px-8 bg-white/10 hover:bg-white/15 text-white rounded-2xl font-medium transition-colors text-[16px]">
                  View Live Demo
                </button>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                className="relative rounded-3xl bg-[#020617] border border-white/5 shadow-2xl p-8">
                <div className="flex items-center justify-between border-b border-white/5 pb-6 mb-8">
                  <div>
                    <h4 className="text-white font-bold text-[20px] mb-1">Tirunelveli Collectorate</h4>
                    <p className="text-slate-400 text-[16px]">Revenue Department</p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-400 text-[14px] mb-1">Current Time</p>
                    <p className="text-white font-mono text-[16px]">10:45 AM</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-white/5 rounded-2xl p-6 h-[140px] flex flex-col justify-between">
                    <p className="text-slate-400 text-[14px]">Current Token</p>
                    <p className="text-[36px] font-black text-white leading-none">TN-1540</p>
                    <p className="text-emerald-400 text-[14px] font-medium">Counter 3</p>
                  </div>
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-6 h-[140px] flex flex-col justify-between">
                    <p className="text-blue-300 text-[14px]">Your Token</p>
                    <p className="text-[36px] font-black text-blue-400 leading-none">TN-1542</p>
                    <p className="text-slate-400 text-[14px]">Status: Waiting</p>
                  </div>
                </div>

                <div className="bg-white/5 rounded-2xl p-6 flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-[14px] mb-2">Estimated Wait</p>
                    <p className="text-[24px] font-bold text-white">~15 Mins</p>
                  </div>
                  <div className="w-14 h-14 rounded-full border-4 border-white/5 border-t-blue-500 animate-spin"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          8. SERVICES BY DEPARTMENT
      ══════════════════════════════════════════ */}
      <section className="mb-[120px]">
        <div className={containerClass}>
          <div className="text-center mb-20 max-w-4xl mx-auto">
            <h2 className="text-[48px] font-bold text-white mb-6 leading-tight">Browse by Department</h2>
            <p className="text-[20px] text-slate-400 leading-relaxed">Find what you need across all government sectors.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {departments.map((dept, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.05 }} className="group p-8 rounded-3xl bg-[#0f172a] border border-white/5 hover:bg-[#1e293b] transition-all cursor-pointer flex flex-col items-center text-center h-[200px] justify-center">
                <div className="text-slate-400 group-hover:text-blue-400 transition-colors mb-6">{dept.icon}</div>
                <h3 className="text-[18px] font-semibold text-white mb-2">{dept.name}</h3>
                <p className="text-[14px] text-slate-500">{dept.count}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          9. MOBILE APP PROMOTION
      ══════════════════════════════════════════ */}
      <section className="mb-[120px]">
        <div className={containerClass}>
          <div className="bg-gradient-to-br from-blue-600 to-indigo-800 rounded-[40px] p-12 lg:p-24 overflow-hidden relative shadow-2xl">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

            <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
              <div>
                <h2 className="text-[48px] lg:text-[56px] font-bold text-white mb-8 leading-tight">
                  Take the government <br /> in your pocket.
                </h2>
                <p className="text-[20px] text-blue-100 mb-12 max-w-lg leading-relaxed">
                  Download the e-Sarkar mobile app to book appointments, upload documents securely, and track live queues on the go.
                </p>
                <div className="flex flex-wrap items-center gap-6">
                  <button className="flex items-center gap-4 bg-white text-slate-900 h-14 px-8 rounded-2xl font-bold hover:bg-slate-100 transition-colors text-[16px]">
                    <Play size={24} className="fill-current" /> Play Store
                  </button>
                  <button className="flex items-center gap-4 bg-[#020617] text-white h-14 px-8 rounded-2xl font-bold hover:bg-slate-900 transition-colors text-[16px]">
                    <Smartphone size={24} /> App Store
                  </button>
                </div>
              </div>

              <div className="hidden lg:flex justify-end items-center">
                <div className="bg-white p-6 rounded-[32px] shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="w-[240px] h-[240px] bg-slate-100 rounded-[24px] flex items-center justify-center flex-col gap-4">
                    <QrCode size={140} className="text-slate-800" />
                    <span className="text-[14px] font-bold text-slate-500 uppercase tracking-widest mt-2">Scan to DL</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          10. TESTIMONIALS
      ══════════════════════════════════════════ */}
      <section className="mb-[120px]">
        <div className={containerClass}>
          <div className="text-center mb-20 max-w-4xl mx-auto">
            <h2 className="text-[48px] font-bold text-white mb-6 leading-tight">Trusted by Millions</h2>
            <p className="text-[20px] text-slate-400 leading-relaxed">Hear what citizens and officers have to say about e-Sarkar.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {feedbackData.slice(0, 4).map((item, i) => (
              <motion.div key={item.id} {...fadeUp} transition={{ delay: i * 0.1 }} className="bg-[#0f172a] rounded-3xl p-8 flex flex-col h-[280px]">
                <div className="flex gap-1 text-orange-400 mb-6">
                  {[...Array(item.rating)].map((_, j) => <Star key={j} size={18} className="fill-current" />)}
                </div>
                <p className="text-slate-300 text-[18px] leading-relaxed mb-8 flex-1 italic">&quot;{item.comment}&quot;</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-[16px]">
                    {item.citizen.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-[16px] mb-1">{item.citizen}</p>
                    <p className="text-slate-500 text-[14px]">{item.service}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          11. FAQ SECTION
      ══════════════════════════════════════════ */}
      <section className="mb-[120px]">
        <div className={containerClass}>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-[48px] font-bold text-white mb-6 leading-tight">Frequently Asked Questions</h2>
              <p className="text-[20px] text-slate-400 leading-relaxed">Everything you need to know about the platform.</p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-[#0f172a] rounded-3xl overflow-hidden">
                  <button
                    className="w-full px-8 py-6 flex items-center justify-between text-left"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="font-semibold text-white text-[20px] pr-6">{faq.q}</span>
                    <ChevronDown className={`text-slate-400 transition-transform duration-300 flex-shrink-0 ${openFaq === i ? 'rotate-180' : ''}`} size={24} />
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-8 pb-8 text-slate-400 text-[18px] leading-relaxed border-t border-white/5 pt-6">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          12. FOOTER
      ══════════════════════════════════════════ */}
      <footer className="bg-[#0f172a] pt-24 pb-12 mt-[120px]">
        <div className={containerClass}>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-12 mb-20">
            <div className="col-span-2 lg:col-span-4">
              <Link to="/" className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-2xl">🏛️</div>
                <div>
                  <p className="text-white font-bold text-[20px] leading-tight mb-1">e-Sarkar</p>
                  <p className="text-[14px] text-slate-400">Government of India</p>
                </div>
              </Link>
              <p className="text-slate-400 text-[16px] leading-relaxed max-w-sm mb-10">
                A Digital India initiative transforming citizen services through technology. Book appointments, skip queues, and save time.
              </p>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer transition-colors"><Mail size={20} /></div>
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer transition-colors"><Phone size={20} /></div>
              </div>
            </div>

            <div className="lg:col-span-2 lg:col-start-6">
              <h4 className="text-white font-semibold text-[18px] mb-8">Services</h4>
              <ul className="space-y-5">
                {['Book Appointment', 'Track Token', 'Find Offices', 'Departments', 'Forms Download'].map(link => (
                  <li key={link}><Link to="#" className="text-slate-400 hover:text-white text-[16px] transition-colors">{link}</Link></li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 lg:col-start-9">
              <h4 className="text-white font-semibold text-[18px] mb-8">Support</h4>
              <ul className="space-y-5">
                {['Help Center', 'Contact Us', 'Grievance Redressal', 'Accessibility', 'Site Map'].map(link => (
                  <li key={link}><Link to="#" className="text-slate-400 hover:text-white text-[16px] transition-colors">{link}</Link></li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 lg:col-start-11">
              <h4 className="text-white font-semibold text-[18px] mb-8">Legal</h4>
              <ul className="space-y-5">
                {['Privacy Policy', 'Terms of Use', 'Copyright Policy', 'Disclaimer', 'Right to Information'].map(link => (
                  <li key={link}><Link to="#" className="text-slate-400 hover:text-white text-[16px] transition-colors">{link}</Link></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-slate-500 text-[16px]">© {new Date().getFullYear()} Government of India. All Rights Reserved.</p>
            <div className="flex items-center gap-2 text-[16px] text-slate-500">
              Designed for <span className="font-semibold text-slate-300 px-1">Digital India</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
