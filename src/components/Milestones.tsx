import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const milestones = [
  {
    year: 'Tahap 01 • Akses Akun',
    title: 'Login ke Portal Klien',
    desc: 'Masuk menggunakan akun institusi atau pendidik Anda untuk mengakses ruang kerja proyek dan mengelola kebutuhan media pembelajaran secara terpusat.',
    color: '#3D7A68',
  },
  {
    year: 'Tahap 02 • Konfigurasi',
    title: 'Kustomisasi Produk Sesuai Kebutuhan',
    desc: 'Sesuaikan topik pembelajaran, jenjang kelas, aset visual, hingga mekanisme simulasi dan kuis agar selaras dengan tujuan pembelajaran Anda.',
    color: '#317873',
  },
  {
    year: 'Tahap 03 • Distribusi',
    title: 'Unduh Paket Aplikasi',
    desc: 'Setelah proses pengembangan dan penyesuaian selesai, unduh paket aplikasi lengkap langsung melalui dasbor klien dengan cepat dan aman.',
    color: '#5A9E8A',
  },
  {
    year: 'Tahap 04 • Implementasi',
    title: 'Selesai & Siap Digunakan',
    desc: 'Produk telah siap dijalankan di berbagai perangkat siswa maupun pengajar—mendukung akses penuh secara offline untuk kegiatan belajar di kelas.',
    color: '#E68A49',
  },
];

function TimelineSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  return (
    <div ref={ref} className="relative mt-14">
      {/* Scroll-animated vertical line */}
      <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#E2E8F0] md:-translate-x-px">
        <motion.div
          style={{ scaleY, transformOrigin: 'top' }}
          className="absolute inset-0 timeline-line rounded-full"
        />
      </div>

      <div className="space-y-10">
        {milestones.map((m, i) => (
          <motion.div
            key={m.title}
            initial={{ opacity: 0, x: i % 2 === 0 ? -32 : 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className={`relative flex items-start gap-6 md:gap-0 ${
              i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            }`}
          >
            {/* Dot */}
            <div
              className="relative z-10 ml-3 md:ml-0 md:absolute md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full border-4 border-white flex items-center justify-center shadow-md flex-shrink-0"
              style={{ background: m.color }}
            >
              <span className="text-white text-[11px] font-bold leading-none text-center px-1">{i + 1}</span>
            </div>

            {/* Content */}
            <div className={`bg-white rounded-2xl p-5 card-shadow md:w-5/12 ml-8 md:ml-0 ${i % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
              <span
                className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold mb-2"
                style={{ background: `${m.color}18`, color: m.color }}
              >
                {m.year}
              </span>
              <h4 className="font-heading font-700 text-[15px] text-[#1E293B] mb-1.5">{m.title}</h4>
              <p className="text-[13px] text-[#475569] leading-relaxed">{m.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Milestones() {
  return (
    <section id="perjalanan" className="py-24 section-bg-alt relative">
      {/* Subtle grid background pattern */}
      <div className="grid-pattern absolute inset-0 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E293B] leading-tight mb-4">
            proses pesan cepat dan <span className="text-[#3D7A68]" style={{ fontFamily: "'Edu VIC WA NT Hand', cursive", fontWeight: 700 }}>mudah</span>
          </h2>
          <p className="text-[16px] text-[#475569] leading-relaxed">
            Proses terstruktur dan transparan untuk menghadirkan media pembelajaran interaktif yang siap digunakan di institusi Anda.
          </p>
        </motion.div>

        <TimelineSection />
      </div>
    </section>
  );
}
