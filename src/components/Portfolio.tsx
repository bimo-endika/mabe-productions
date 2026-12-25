import { motion } from 'framer-motion';
import { Gamepad2, MonitorSmartphone, WifiOff } from 'lucide-react';

const productHighlights = [
  {
    icon: MonitorSmartphone,
    title: 'Simulasi Interaktif & Praktikum Virtual',
    description: 'Membantu siswa mencoba skenario belajar langsung di laptop maupun ponsel.',
  },
  {
    icon: Gamepad2,
    title: 'Kuis Gamifikasi & Dashboard Progres',
    description: 'Rekap nilai otomatis, lencana pencapaian, dan pantauan progres belajar.',
  },
  {
    icon: WifiOff,
    title: 'Dapat Digunakan Online Maupun Offline',
    description: 'Terdapat pilihan media aplikasi ataupun website.',
  },
];

export default function Portfolio() {
  return (
    <section id="hasil-karya" className="py-24 bg-[#F6F8FA] overflow-hidden relative">
      {/* Subtle grid background pattern */}
      <div className="grid-pattern absolute inset-0 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-[1fr_0.92fr] gap-10 lg:gap-20 items-center"
        >
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <img
              src="/portfolio-devices.png"
              alt="Media pembelajaran interaktif di laptop dan ponsel"
              className="block w-full max-w-[700px] h-auto object-contain"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-xl"
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E293B] leading-[1.15] mb-5">
              Dari Materi Abstrak Menjadi Eksplorasi <span className="text-[#3D7A68]" style={{ fontFamily: "'Edu VIC WA NT Hand', cursive", fontWeight: 700 }}>Nyata</span> di Kelas
            </h2>

            <p className="text-[15px] text-[#475569] leading-relaxed mb-7">
              Presentasi satu arah sering membuat konsep sulit dibayangkan dan evaluasi manual menyita waktu. Mabe Productions menyatukan simulasi interaktif, kuis gamifikasi, dan dashboard progres dalam satu pengalaman belajar yang ringan.
            </p>

            <div className="border-t border-[#CBD5E1]/70">
              {productHighlights.map((highlight) => (
                <div key={highlight.title} className="flex gap-3 py-4 border-b border-[#CBD5E1]/70">
                  <div className="w-8 h-8 rounded-lg bg-[#3D7A68]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <highlight.icon size={16} className="text-[#3D7A68]" />
                  </div>
                  <div>
                    <h3 className="font-heading font-700 text-[14px] text-[#1E293B] mb-1">
                      {highlight.title}
                    </h3>
                    <p className="text-[13px] text-[#475569] leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>


          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
