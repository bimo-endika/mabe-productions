import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, LogIn } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const navLinks = [
  { label: 'Beranda', href: '/#beranda' },
  { label: 'Keunggulan', href: '/#keunggulan' },
  { label: 'Hasil Karya', href: '/hasil-karya' },
  { label: 'Alur Pemesanan', href: '/#perjalanan' },
  { label: 'Pesan', href: '/pesan' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profile, signOut } = useAuth();

  const displayName = profile?.full_name ?? user?.email ?? '';

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMenuOpen(false);

    if (href.startsWith('/#')) {
      e.preventDefault();
      const targetId = href.substring(1); // remove the leading /

      if (location.pathname !== '/') {
        navigate('/');
        // Wait for navigation and then scroll
        setTimeout(() => {
          const el = document.querySelector(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        const el = document.querySelector(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <div className="progress-bar-track">
        <motion.div
          style={{ scaleX, transformOrigin: '0%' }}
          className="h-full bg-[#3D7A68] rounded-full"
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || location.pathname !== '/' ? 'glass shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group"
            >
              <img
                src="/logo.png"
                alt="Mabe Productions Logo"
                className="w-9 h-9 object-contain rounded-xl group-hover:scale-105 transition-transform"
              />
              <span className="font-heading font-700 text-[17px] text-[#1E293B] tracking-tight leading-none">
                Mabe <span className="text-[#3D7A68]">Productions</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className="px-3.5 py-2 rounded-lg text-[14px] font-medium text-[#475569] hover:text-[#3D7A68] hover:bg-[#3D7A68]/8 transition-all duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-3">
              {user ? (
                <div className="hidden sm:flex items-center gap-2">
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E2E8F0] text-[14px] font-semibold text-[#1E293B] hover:border-[#3D7A68]/40 hover:bg-[#F2F6F4] transition-all"
                  >
                    <User size={16} className="text-[#3D7A68]" />
                    <span className="max-w-[140px] truncate">{displayName}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E2E8F0] text-[14px] font-semibold text-[#475569] hover:border-[#EF4444]/40 hover:bg-[#FEF2F2] hover:text-[#EF4444] transition-all"
                    aria-label="Logout"
                  >
                    <LogOut size={16} />
                    Keluar
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#3D7A68]/30 text-[#3D7A68] text-[14px] font-semibold hover:bg-[#3D7A68]/8 transition-all"
                >
                  <LogIn size={16} />
                  Masuk
                </Link>
              )}
              <Link
                to="/pesan"
                className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-full bg-[#E68A49] text-white text-[14px] font-semibold hover:bg-[#C97030] transition-all duration-200 amber-shadow hover:scale-105"
              >
                ORDER NOW
              </Link>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 rounded-lg text-[#475569] hover:bg-[#3D7A68]/8 transition-colors"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden glass border-t border-[#3D7A68]/10 px-4 pb-4 pt-2"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className="px-4 py-3 rounded-xl text-[15px] font-medium text-[#475569] hover:text-[#3D7A68] hover:bg-[#3D7A68]/8 transition-all"
                >
                  {link.label}
                </Link>
              ))}
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setMenuOpen(false)}
                    className="px-4 py-3 rounded-xl text-[15px] font-medium text-[#1E293B] hover:text-[#3D7A68] hover:bg-[#3D7A68]/8 transition-all flex items-center gap-2"
                  >
                    <User size={18} className="text-[#3D7A68]" />
                    {displayName}
                  </Link>
                  <button
                    onClick={() => { setMenuOpen(false); handleLogout(); }}
                    className="px-4 py-3 rounded-xl text-[15px] font-medium text-[#EF4444] hover:bg-[#FEF2F2] transition-all flex items-center gap-2 w-full text-left"
                  >
                    <LogOut size={18} />
                    Keluar
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-[15px] font-medium text-[#3D7A68] hover:bg-[#3D7A68]/8 transition-all flex items-center gap-2"
                >
                  <LogIn size={18} />
                  Masuk
                </Link>
              )}
              <Link
                to="/pesan"
                className="mt-2 text-center px-5 py-3 rounded-full bg-[#E68A49] text-white text-[14px] font-semibold"
              >
                ORDER NOW
              </Link>
            </nav>
          </motion.div>
        )}
      </header>
    </>
  );
}
