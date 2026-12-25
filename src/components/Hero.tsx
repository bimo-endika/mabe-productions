import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

export default function Hero() {
  const navigate = useNavigate();

  const handleNav = (href: string) => {
    if (href.startsWith('/')) {
      navigate(href);
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="beranda" className="hero-gradient min-h-screen flex items-center pt-20 pb-16 overflow-hidden relative">
      {/* Subtle grid background pattern */}
      <div className="grid-pattern absolute inset-0 pointer-events-none" />
      {/* Organic background shapes */}
      <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-[#3D7A68]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-72 h-72 rounded-full bg-[#E68A49]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left column */}
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="space-y-6 text-center sm:text-left">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1E293B] leading-[1.15] tracking-tight">
              Belajar Materi Sulit Jadi Lebih{' '}
              <span className="text-[#3D7A68]" style={{ fontFamily: "'Edu VIC WA NT Hand', cursive", fontWeight: 700 }}>
                Seru, Visual,
              </span>{' '}
              dan Mudah Dipahami
            </h1>

            <p className="text-[17px] text-[#475569] leading-relaxed max-w-lg mx-auto sm:mx-0">
              Mabe Productions menghadirkan media belajar interaktif berisi animasi, simulasi
              praktikum virtual, dan kuis berbasis permainan yang bisa diakses ringan di HP
              maupun laptop.
            </p>

            <div className="flex flex-wrap gap-3 pt-1 justify-center sm:justify-start">
              <button
                onClick={() => handleNav('#hasil-karya')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#3D7A68] text-white font-semibold text-[15px] hover:bg-[#2D5C4E] transition-all duration-200 hover:scale-105 shadow-sm"
              >
                Lihat Hasil Karya
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => handleNav('/pesan')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-[#3D7A68] text-[#3D7A68] font-semibold text-[15px] hover:bg-[#3D7A68]/8 transition-all duration-200"
              >
                <Play size={15} />
                Pesan Sekarang
              </button>
            </div>

          </motion.div>

          {/* Right column — Interactive Card */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="bg-transparent shadow-none">
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet="/hero-mobile.png"
                />
                <img
                  src="/hero-desktop.png"
                  alt="Tampilan media pembelajaran interaktif Mabe Productions di ponsel"
                  className="block w-full max-w-[520px] md:max-w-[560px] mx-auto h-auto object-contain shadow-none"
                />
              </picture>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
