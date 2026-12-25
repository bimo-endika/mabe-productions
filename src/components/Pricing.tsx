import { useNavigate } from 'react-router-dom';

export default function Pricing() {
  const navigate = useNavigate();

  return (
    <section id="paket-layanan" className="py-24 bg-[#FAF9F6] relative overflow-hidden">
      {/* Subtle grid background pattern */}
      <div className="grid-pattern absolute inset-0 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E293B] leading-tight mb-4">
            <span className="text-[#3D7A68]" style={{ fontFamily: "'Edu VIC WA NT Hand', cursive", fontWeight: 700 }}>Pilih</span> Paket yang Paling Pas untuk Anda
          </h2>
          <p className="text-[16px] text-[#475569] leading-relaxed">
            Website Online &amp; Aplikasi Utuh. Pilih sesuai kebutuhan Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-8">
          <div className="bg-white rounded-3xl p-6 sm:p-8 card-shadow flex flex-col h-full">
            <div className="flex-grow">
              <h3 className="font-heading font-700 text-[20px] text-[#1E293B] mb-2">Paket Sewaan</h3>
              <p className="text-[13px] text-[#475569] mb-4">Platform Website — Akses online berbasis website selama masa sewa aktif (Minimal sewa 3 bulan).</p>
              <p className="text-[24px] font-bold text-[#1E293B] mb-6">Rp 30.000 - Rp 100.000 <span className="text-[13px] font-normal text-[#475569]">/ bulan</span></p>
            </div>
            <button onClick={() => navigate('/pesan?paket=sewaan')} className="w-full py-3.5 rounded-2xl bg-[#3D7A68] text-white font-semibold mt-auto">Pilih Paket Sewaan</button>
          </div>
          <div className="bg-white rounded-3xl p-6 sm:p-8 card-shadow flex flex-col h-full">
            <div className="flex-grow">
              <h3 className="font-heading font-700 text-[20px] text-[#1E293B] mb-2">Paket Modul Kostum</h3>
              <p className="text-[13px] text-[#475569] mb-4">Platform Aplikasi — Kepemilikan aplikasi secara utuh dan permanen tanpa batas waktu.</p>
              <p className="text-[24px] font-bold text-[#1E293B] mb-6">Rp 150.000 – Rp 300.000 <span className="text-[13px] font-normal text-[#475569]">(sekali bayar)</span></p>
            </div>
            <button onClick={() => navigate('/pesan?paket=modul_kostum')} className="w-full py-3.5 rounded-2xl bg-[#E68A49] text-white font-semibold mt-auto">Pilih Paket Modul Kostum</button>
          </div>
        </div>
      </div>
    </section>
  );
}