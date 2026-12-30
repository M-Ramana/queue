import { Link, useNavigate } from 'react-router-dom';
import { Bell, Globe, Moon, Sun, LogOut, User, ChevronDown, Shield, Menu } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const { isLoggedIn, user, role, logout, toggleDarkMode, darkMode, unreadCount, language, setLanguage, toggleSidebar } = useAppStore();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); setProfileOpen(false); };

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'ta', label: 'தமிழ்' },
    { code: 'te', label: 'తెలుగు' },
    { code: 'ml', label: 'മലയാളം' },
    { code: 'kn', label: 'ಕನ್ನಡ' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0f172a]/90 backdrop-blur-xl shadow-lg shadow-black/20' : 'bg-transparent pt-2'}`}>
      <div className="max-w-[1440px] w-full mx-auto px-5 md:px-10 lg:px-16 xl:px-20 h-[88px] flex items-center justify-between">

        {/* Left — Logo + Government Name */}
        <div className="flex items-center gap-4">
          {isLoggedIn && (
            <button onClick={toggleSidebar}
              className="p-3 rounded-2xl text-slate-400 hover:text-white hover:bg-white/5 transition-all lg:hidden">
              <Menu size={24} />
            </button>
          )}
          <Link to="/" className="flex items-center gap-4 flex-shrink-0 group py-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-2xl shadow-xl shadow-blue-900/40 group-hover:scale-105 transition-transform duration-300">
              🏛️
            </div>
            <div className="hidden sm:block">
              <p className="text-white font-bold text-xl leading-tight tracking-wide">e-Sarkar</p>
              <p className="text-sm text-slate-400 leading-tight mt-0.5">Government of India</p>
            </div>
          </Link>
        </div>

        {/* Center nav links */}
        <div className="hidden lg:flex items-center justify-center flex-1 px-10 gap-8">
          {[
            { to: '/services', label: 'Services' },
            { to: '/offices', label: 'Offices' },
            { to: '/#how-it-works', label: 'How It Works' },
            { to: '/track', label: 'Track Token' },
            { to: '/help', label: 'Help' },
          ].map(l => (
            <Link key={l.label} to={l.to}
              className="text-[16px] font-medium text-slate-300 hover:text-white transition-colors py-2">
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-4">

          {/* Language Switcher */}
          <div className="relative hidden sm:block">
            <button onClick={() => { setLangOpen(!langOpen); setProfileOpen(false); }}
              className="flex items-center gap-2 px-4 h-12 rounded-2xl text-slate-300 hover:text-white hover:bg-white/5 text-[15px] font-medium transition-all">
              <Globe size={18} />
              <span>{language.toUpperCase()}</span>
              <ChevronDown size={16} className={`transition-transform duration-300 ${langOpen ? 'rotate-180' : ''}`} />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-[calc(100%+12px)] bg-[#1e293b] rounded-2xl p-2 w-44 z-50 shadow-2xl ring-1 ring-white/5">
                {languages.map(l => (
                  <button key={l.code} onClick={() => { setLanguage(l.code); setLangOpen(false); }}
                    className={`w-full text-left px-4 py-3 rounded-xl text-[15px] font-medium transition-all ${language === l.code ? 'text-blue-400 bg-blue-500/10' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}>
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark mode toggle */}
          <button onClick={toggleDarkMode}
            className="w-12 h-12 flex items-center justify-center rounded-2xl text-slate-300 hover:text-white hover:bg-white/5 transition-all hidden sm:flex">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {isLoggedIn ? (
            <>
              {/* Notification bell */}
              <Link to="/citizen/notifications"
                className="relative w-12 h-12 flex items-center justify-center rounded-2xl text-slate-300 hover:text-white hover:bg-white/5 transition-all">
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-2.5 right-2.5 w-5 h-5 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold ring-2 ring-[#0f172a]">
                    {unreadCount}
                  </span>
                )}
              </Link>

              {/* Profile dropdown */}
              <div className="relative">
                <button onClick={() => { setProfileOpen(!profileOpen); setLangOpen(false); }}
                  className="flex items-center gap-3 px-3 h-12 rounded-2xl bg-white/5 hover:bg-white/10 transition-all">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {user?.avatar || 'U'}
                  </div>
                  <div className="hidden sm:block text-left mr-1">
                    <p className="text-[15px] font-semibold text-white leading-none">{user?.name?.split(' ')[0]}</p>
                  </div>
                  <ChevronDown size={16} className={`text-slate-400 transition-transform duration-300 ${profileOpen ? 'rotate-180' : ''}`} />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-[calc(100%+12px)] bg-[#1e293b] rounded-2xl p-2 w-60 z-50 shadow-2xl ring-1 ring-white/5">
                    <div className="px-4 py-4 mb-2 bg-white/5 rounded-xl">
                      <p className="text-white font-semibold text-[15px]">{user?.name}</p>
                      <p className="text-slate-400 text-[13px] capitalize mt-1">{role} Portal</p>
                    </div>
                    <Link to={`/${role}/dashboard`} onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-[15px] text-slate-300 hover:text-white hover:bg-white/5 transition-all">
                      <User size={18} /> Dashboard
                    </Link>
                    <Link to="/demo-select" onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-[15px] text-slate-300 hover:text-white hover:bg-white/5 transition-all">
                      <Shield size={18} /> Switch Role
                    </Link>
                    <div className="mt-2 pt-2 border-t border-white/5">
                      <button onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-[15px] text-red-400 hover:bg-red-500/10 transition-all">
                        <LogOut size={18} /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/demo-select" className="text-slate-300 hover:text-white text-[16px] font-medium px-2 py-2 hidden sm:block transition-colors">Login</Link>
              <Link to="/demo-select" className="text-slate-300 hover:text-white text-[16px] font-medium px-2 py-2 hidden sm:block transition-colors">Register</Link>
              <Link to="/book" className="flex items-center justify-center h-12 bg-blue-600 hover:bg-blue-500 text-white px-8 rounded-2xl text-[16px] font-semibold transition-colors shadow-lg shadow-blue-600/20">
                Book Appointment
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
