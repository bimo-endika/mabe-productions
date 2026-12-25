import { Mail, Phone } from 'lucide-react';

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const quickLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Keunggulan', href: '#keunggulan' },
  { label: 'Hasil Karya', href: '#hasil-karya' },
  { label: 'Alur Pemesanan', href: '#perjalanan' },
  { label: 'Konsultasi', href: '#konsultasi' },
];

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1E293B] text-white relative">
      {/* Subtle grid background pattern */}
      <div className="grid-pattern absolute inset-0 pointer-events-none opacity-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="Mabe Productions Logo"
                className="w-10 h-10 object-contain rounded-xl"
              />
              <span className="font-heading font-700 text-[18px] tracking-tight">
                Mabe <span className="text-[#5A9E8A]">Productions</span>
              </span>
            </div>
            <p className="text-[14px] text-white/60 leading-relaxed max-w-sm">
              Membuat Belajar Lebih Hidup, Visual, dan Menyenangkan — menghadirkan media pembelajaran interaktif untuk pelajar, guru, dan institusi di seluruh Indonesia.
            </p>
            <div className="flex gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center hover:bg-[#3D7A68] transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href="mailto:bimoendika@gmail.com"
                className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center hover:bg-[#3D7A68] transition-colors"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
              <a
                href="tel:+6283894141044"
                className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center hover:bg-[#3D7A68] transition-colors"
                aria-label="Telepon"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-600 text-[13px] uppercase tracking-widest text-white/40 mb-4">
              Navigasi
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                    className="text-[14px] text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-600 text-[13px] uppercase tracking-widest text-white/40 mb-4">
              Kontak
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <Mail size={15} className="text-[#5A9E8A] mt-0.5 flex-shrink-0" />
                <span className="text-[13px] text-white/70">bimoendika@gmail.com</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone size={15} className="text-[#5A9E8A] mt-0.5 flex-shrink-0" />
                <span className="text-[13px] text-white/70">+62 838-9414-1044</span>
              </div>
              <div className="mt-4 p-3.5 rounded-xl bg-white/8 border border-white/10">
                <p className="text-[12px] text-[#E68A49] font-semibold mb-1">Jam Layanan</p>
                <p className="text-[12px] text-white/60 leading-relaxed">
                  Senin – Jumat, 09.00–17.00 WIB<br />
                  Respons WhatsApp dalam 1×24 jam
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-white/40">
            © 2024 Mabe Productions. Seluruh hak dilindungi.
          </p>
          <p className="text-[12px] text-white/40">
            Dibuat dengan semangat untuk pendidikan Indonesia 🇮🇩
          </p>
        </div>
      </div>
    </footer>
  );
}
