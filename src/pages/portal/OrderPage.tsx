import { useState, useEffect, useRef } from 'react';
import { useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import type { OrderRequest } from '../../types/database';
import { order, profile as profileApi } from '../../lib/supabase';
import { jsPDF } from 'jspdf';

type PackageType = OrderRequest['package_type'];
type PlatformType = OrderRequest['platform'];
type EducationLevel = OrderRequest['education_level'];

const packageOptions: { value: PackageType; label: string; desc: string }[] = [
  { value: 'sewaan', label: 'Paket Sewaan', desc: 'Akses website online untuk durasi sewa tertentu.' },
  { value: 'modul_kostum', label: 'Paket Modul Kostum', desc: 'Kepemilikan aplikasi secara utuh (one-time).' },
];

const educationLevels: { value: EducationLevel; label: string }[] = [
  { value: 'SD', label: 'SD' },
  { value: 'SMP', label: 'SMP' },
  { value: 'SMA', label: 'SMA' },
  { value: 'Kuliah', label: 'Kuliah' },
];

const subjectOptions = [
  { value: 'matematika', label: 'Matematika' },
  { value: 'bahasa_inggris', label: 'Bahasa Inggris' },
  { value: 'ipa', label: 'IPA' },
  { value: 'ips', label: 'IPS' },
  { value: 'bahasa_indonesia', label: 'Bahasa Indonesia' },
  { value: 'komputer', label: 'Komputer / IT' },
] as const;

const featureOptions = [
  { value: 'animasi_materi', label: 'Animasi Materi' },
  { value: 'simulasi_virtual', label: 'Simulasi Virtual' },
  { value: 'kuis_gamifikasi', label: 'Kuis Gamifikasi' },
  { value: 'narasi_audio', label: 'Narasi Audio' },
] as const;

const rentalOptions = [3, 6, 9, 12];

const priceMonthly: Record<EducationLevel, [number, number]> = {
  SD: [30000, 100000],
  SMP: [50000, 100000],
  SMA: [70000, 100000],
  Kuliah: [100000, 100000],
};

function formatRupiah(n: number) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

function estimatedPrice(pkg: PackageType, level: EducationLevel | null, months: number): string {
  if (pkg === 'modul_kostum') return 'Rp 150.000 – Rp 300.000';
  if (!level) return '—';
  const [lo, hi] = priceMonthly[level];
  return `${formatRupiah(lo * months)} – ${formatRupiah(hi * months)}`;
}

interface OrderFormValues {
  full_name: string;
  school: string;
  whatsapp: string;
  package_type: PackageType;
  platform: PlatformType;
  education_level: EducationLevel | null;
  rental_months: number | null;
  subject: string | null;
  topic: string | null;
  features: string[];
  material_link: string | null;
  deadline: string | null;
  notes: string | null;
}

export default function OrderPage() {
  const { user, profile, loading: authLoading } = useAuth();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<OrderRequest | null>(null);
  const [duplicatePrevention, setDuplicatePrevention] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const urlPackage = new URLSearchParams(location.search).get('paket') as PackageType | null;

  const [form, setForm] = useState<OrderFormValues>({
    full_name: profile?.full_name || '',
    school: profile?.institution || '',
    whatsapp: profile?.whatsapp || '',
    package_type: urlPackage === 'modul_kostum' ? 'modul_kostum' : 'sewaan',
    platform: urlPackage === 'modul_kostum' ? 'aplikasi' : 'website',
    education_level: null,
    rental_months: 3,
    subject: null,
    topic: null,
    features: [],
    material_link: null,
    deadline: null,
    notes: '',
  });

  useEffect(() => {
    const p = form.package_type;
    setForm(prev => ({ ...prev, platform: p === 'modul_kostum' ? 'aplikasi' : 'website' }));
  }, [form.package_type]);

  if (authLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6]"><div className="w-8 h-8 border-3 border-[#3D7A68] border-t-transparent rounded-full animate-spin" /></div>;
  }
  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (duplicatePrevention) return;
    setDuplicatePrevention(true);
    setIsSubmitting(true);
    const code = `MB-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const orderData = {
      user_id: user.id,
      order_code: code,
      package_type: form.package_type,
      platform: form.platform,
      education_level: form.education_level!,
      rental_months: form.package_type === 'sewaan' ? Number(form.rental_months) : null,
      estimated_price: estimatedPrice(form.package_type, form.education_level, form.rental_months || 3),
      subject: form.subject || null,
      topic: form.topic || null,
      features: form.features,
      material_link: form.material_link || null,
      deadline: form.deadline || null,
      notes: form.notes || null,
      status: 'menunggu_konfirmasi_wa' as const,
      admin_notes: null,
      result_url: null,
    };
    try {
      // Pastikan profil pengguna tersedia agar constraint FK orders.user_id -> profiles(id) terpenuhi.
      const existingProfile = await profileApi.get(user.id);
      if (!existingProfile) {
        await profileApi.create({
          id: user.id,
          full_name: form.full_name || 'Pelanggan',
          institution: null,
          whatsapp: null,
          role: 'customer',
        });
      }

      const { data: created, error } = await order.create(orderData as any);
      if (error) {
        console.error('[Order] Gagal menyimpan pesanan:', error);
        alert(`Gagal menyimpan pesanan: ${error.message}`);
        return;
      }
      if (created) {
        setCreatedOrder(created);
        setShowConfirmation(true);
      } else {
        alert('Gagal menyimpan pesanan. Silakan coba lagi.');
      }
    } catch (err) {
      console.error('[Order] Terjadi kesalahan saat menyimpan pesanan:', err);
      alert(err instanceof Error ? `Gagal menyimpan pesanan: ${err.message}` : 'Terjadi kesalahan saat menyimpan pesanan.');
    } finally {
      setIsSubmitting(false);
      setDuplicatePrevention(false);
    }
  };

  const downloadPdf = () => {
    if (!createdOrder) return;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Mabe Productions - Rincian Pesanan', 20, 20);
    doc.setFontSize(11);
    let y = 35;
    const lines = [
      `Kode Tiket: ${createdOrder.order_code}`,
      `Tanggal: ${new Date(createdOrder.created_at).toLocaleDateString('id-ID')}`,
      `Pelanggan: ${profile?.full_name || 'Pelanggan'}`,
      `Institusi: ${profile?.institution || '-'}`,
      `WhatsApp: ${profile?.whatsapp || '-'}`,
      `Paket: ${createdOrder.package_type === 'sewaan' ? 'Paket Sewaan' : 'Paket Modul Kostum'}`,
      `Platform: ${createdOrder.platform === 'website' ? 'Website' : 'Aplikasi'}`,
      `Jenjang: ${createdOrder.education_level}`,
      ...(createdOrder.rental_months ? [`Durasi Sewa: ${createdOrder.rental_months} bulan`] : []),
      `Estimasi Harga: ${createdOrder.estimated_price}`,
      `Mata Pelajaran: ${createdOrder.subject || '-'}`,
      `Topik: ${createdOrder.topic || '-'}`,
      `Fitur: ${createdOrder.features.join(', ') || '-'}`,
      `Link Materi: ${createdOrder.material_link || '-'}`,
      `Deadline: ${createdOrder.deadline || '-'}`,
      `Catatan: ${createdOrder.notes || '-'}`,
      '',
      'Pembayaran dan transaksi dilanjutkan via WhatsApp Admin dengan melampirkan PDF ini.',
    ];
    lines.forEach(l => { doc.text(l, 20, y); y += 7; });
    doc.save(`Rincian-Pesanan-${createdOrder.order_code}.pdf`);
  };

  const waLink = () => {
    if (!createdOrder) return '#';
    const msg = `Halo Admin Mabe Productions, saya ingin melanjutkan transaksi.\n\nKode Tiket: ${createdOrder.order_code}\nPaket: ${createdOrder.package_type === 'sewaan' ? 'Paket Sewaan' : 'Paket Modul Kostum'}\nPlatform: ${createdOrder.platform === 'website' ? 'Website' : 'Aplikasi'}\nJenjang: ${createdOrder.education_level}\n${createdOrder.rental_months ? `Durasi Sewa: ${createdOrder.rental_months} bulan\n` : ''}Estimasi Harga: ${createdOrder.estimated_price}\nPelanggan: ${profile?.full_name || ''}\n\nSaya melampirkan PDF rincian pesanan untuk proses pembayaran.`;
    return `https://wa.me/6283894141044?text=${encodeURIComponent(msg)}`;
  };

  if (showConfirmation && createdOrder) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] py-10 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 card-shadow text-center">
          <h2 className="text-2xl font-extrabold text-[#1E293B] mb-2">Pesanan Berhasil Dibuat!</h2>
          <p className="text-[#475569] mb-4">Kode Tiket Pesanan Anda:</p>
          <p className="text-3xl font-bold text-[#3D7A68] mb-6">{createdOrder.order_code}</p>
          <div className="space-y-3">
            <button onClick={downloadPdf} className="w-full py-3.5 rounded-2xl bg-[#3D7A68] text-white font-semibold">Download Rincian Pesanan (PDF)</button>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="block w-full py-3.5 rounded-2xl border-2 border-[#3D7A68] text-[#3D7A68] font-semibold">Kirim Pesanan ke WhatsApp Admin</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-24 pb-12 relative overflow-hidden">
      <div className="grid-pattern absolute inset-0 pointer-events-none" />
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1E293B] leading-[1.15] tracking-tight mb-6">
            Pesan Sesuai{' '}
            <span className="text-[#3D7A68]" style={{ fontFamily: "'Edu VIC WA NT Hand', cursive", fontWeight: 700 }}>
              Keinginanmu
            </span>
          </h1>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8">
              <form ref={formRef} onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  <div><label className="block text-xs font-semibold mb-1">Nama Lengkap</label><input value={form.full_name} onChange={e=>setForm(p=>({...p,full_name:e.target.value}))} className="w-full px-3 py-2 text-sm rounded-xl border border-[#E2E8F0]" /></div>
                  <div><label className="block text-xs font-semibold mb-1">Institusi / Sekolah</label><input value={form.school} onChange={e=>setForm(p=>({...p,school:e.target.value}))} className="w-full px-3 py-2 text-sm rounded-xl border border-[#E2E8F0]" /></div>
                  <div><label className="block text-xs font-semibold mb-1">Nomor WhatsApp</label><input value={form.whatsapp} onChange={e=>setForm(p=>({...p,whatsapp:e.target.value}))} className="w-full px-3 py-2 text-sm rounded-xl border border-[#E2E8F0]" /></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">
                  <div className="md:col-span-6 grid grid-cols-2 gap-2.5">
                    {packageOptions.map(opt=>(
                      <button key={opt.value} type="button" onClick={()=>setForm(p=>({...p,package_type:opt.value}))} className={`p-3 rounded-xl border-2 text-left text-sm ${form.package_type===opt.value?'border-[#3D7A68] bg-[#3D7A68]/5':'border-[#E2E8F0]'}`}>{opt.label}</button>
                    ))}
                  </div>
                  <div className="md:col-span-6 grid grid-cols-2 gap-2.5">
                    <div className="px-3 py-2 rounded-xl border border-[#E2E8F0] bg-[#F2F6F4] text-sm">{form.platform==='website'?'Website':'Aplikasi'}</div>
                    {form.package_type==='sewaan' ? (
                      <select value={form.rental_months||3} onChange={e=>setForm(p=>({...p,rental_months:Number(e.target.value)}))} className="px-3 py-2 text-sm rounded-xl border border-[#E2E8F0]">
                        {rentalOptions.map(m=><option key={m} value={m}>{m} Bulan</option>)}
                      </select>
                    ) : (
                      <div className="px-3 py-2 rounded-xl border border-[#E2E8F0] bg-[#F2F6F4] text-sm">Permanen</div>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  <select value={form.education_level||''} onChange={e=>setForm(p=>({...p,education_level:e.target.value as EducationLevel}))} className="px-3 py-2 text-sm rounded-xl border border-[#E2E8F0]" required>
                    <option value="">Jenjang</option>
                    {educationLevels.map(l=><option key={l.value} value={l.value}>{l.label}</option>)}
                  </select>
                  <select value={form.subject||''} onChange={e=>setForm(p=>({...p,subject:e.target.value||null}))} className="px-3 py-2 text-sm rounded-xl border border-[#E2E8F0]">
                    <option value="">Mata Pelajaran</option>
                    {subjectOptions.map(s=><option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                  <input value={form.topic||''} onChange={e=>setForm(p=>({...p,topic:e.target.value||null}))} placeholder="Topik / Bab" className="px-3 py-2 text-sm rounded-xl border border-[#E2E8F0]" />
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {featureOptions.map(f=>(
                    <label key={f.value} className="flex items-center gap-2 px-3 py-2 rounded-xl border border-[#E2E8F0] text-sm">
                      <input type="checkbox" checked={form.features.includes(f.value)} onChange={()=>setForm(p=>({...p,features:p.features.includes(f.value)?p.features.filter(x=>x!==f.value):[...p.features,f.value]}))} />
                      {f.label}
                    </label>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
                  <div className="md:col-span-5 space-y-3">
                    <input type="url" value={form.material_link||''} onChange={e=>setForm(p=>({...p,material_link:e.target.value||null}))} placeholder="Link Materi Google Drive (opsional)" className="w-full px-3 py-2 text-sm rounded-xl border border-[#E2E8F0]" />
                    <input type="date" value={form.deadline||''} onChange={e=>setForm(p=>({...p,deadline:e.target.value||null}))} className="w-full px-3 py-2 text-sm rounded-xl border border-[#E2E8F0]" />
                  </div>
                  <div className="md:col-span-7">
                    <textarea rows={4} value={form.notes||''} onChange={e=>setForm(p=>({...p,notes:e.target.value||null}))} placeholder="Catatan Tambahan" className="w-full px-3 py-2 text-sm rounded-xl border border-[#E2E8F0]" />
                  </div>
                </div>
              </form>
            </div>
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
                <div className="bg-[#2E6F5E] text-white px-5 py-3 font-bold">Ringkasan Pesanan</div>
                <div className="p-5 space-y-3 text-sm">
                  <div className="flex justify-between border-b pb-2"><span>Paket</span><span>{form.package_type==='sewaan'?'Paket Sewaan':'Paket Modul Kostum'}</span></div>
                  <div className="flex justify-between border-b pb-2"><span>Platform</span><span>{form.platform==='website'?'Website':'Aplikasi'}</span></div>
                  <div className="flex justify-between border-b pb-2"><span>Hak Akses</span><span>{form.package_type==='sewaan'?'Sewa':'Permanen'}</span></div>
                  <div className="flex justify-between border-b pb-2"><span>Jenjang</span><span>{form.education_level||'-'}</span></div>
                  {form.package_type==='sewaan' && <div className="flex justify-between border-b pb-2"><span>Durasi Sewa</span><span>{form.rental_months} bulan</span></div>}
                  <div className="bg-[#F2F6F4] rounded-xl p-3 font-bold">Estimasi Harga: {estimatedPrice(form.package_type, form.education_level, form.rental_months||3)}</div>
                  <p className="text-xs text-[#647489]">Pemesanan dilakukan di website; pembayaran dan transaksi dilanjutkan melalui WhatsApp Admin dengan melampirkan PDF rincian pesanan.</p>
                  <button type="submit" disabled={isSubmitting||duplicatePrevention||!form.education_level} onClick={()=>formRef.current?.requestSubmit()} className="w-full py-3.5 rounded-2xl bg-[#E67E22] text-white font-semibold">{isSubmitting?'Mengirim...':'Buat Pesanan Sekarang'}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}