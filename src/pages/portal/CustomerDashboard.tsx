import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  History,
  Settings,
  LogOut,
  PlusCircle,
  Download,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Loader2,
  User,
  Mail,
  Phone,
  Building2,
  ChevronDown,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useAuth } from '../../hooks/useAuth';
import { order, profile as profileHelper } from '../../lib/supabase';
import type { Profile, OrderRequest } from '../../types/database';

const navItems = [
  { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard },
  { id: 'orders', label: 'Pesanan Saya', icon: Package },
  { id: 'downloads', label: 'Unduh Modul', icon: Download },
  { id: 'profile', label: 'Profil', icon: Settings },
];

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: React.ComponentType<{ size?: number }> }> = {
  pending: { label: 'Menunggu', color: '#E68A49', bg: '#FDF4EC', icon: Clock },
  processing: { label: 'Diproses', color: '#3D7A68', bg: '#F0F7F4', icon: Loader2 },
  completed: { label: 'Selesai', color: '#22C55E', bg: '#F0FDF4', icon: CheckCircle2 },
  rejected: { label: 'Ditolak', color: '#EF4444', bg: '#FEF2F2', icon: XCircle },
};

export default function CustomerDashboard() {
  const { user, profile, signOut, loading: authLoading, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [orders, setOrders] = useState<OrderRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [profileEditMode, setProfileEditMode] = useState(false);
  const [editForm, setEditForm] = useState({
    full_name: '',
    institution: '',
    whatsapp: '',
  });
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Load orders on mount
  useEffect(() => {
    if (user) {
      loadOrders();
      if (profile) {
        setEditForm({
          full_name: profile.full_name,
          institution: profile.institution || '',
          whatsapp: profile.whatsapp || '',
        });
      }
    }
  }, [user, profile]);

  const loadOrders = async () => {
    if (!user) return;
    setLoading(true);
    const data = await order.getByUser(user.id);
    setOrders(data ?? []);
    setLoading(false);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setSaveError(null);
    setSaveSuccess(false);

    const result = await profileHelper.update(user.id, editForm);
    if (result) {
      setSaveSuccess(true);
      await refreshProfile();
      setTimeout(() => {
        setProfileEditMode(false);
        setSaveSuccess(false);
      }, 2000);
    } else {
      setSaveError('Gagal menyimpan profil. Silakan coba lagi.');
    }
    setSaving(false);
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-[#3D7A68] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === 'menunggu_konfirmasi_wa').length,
    processing: orders.filter((o) => o.status === 'diproses').length,
    completed: orders.filter((o) => o.status === 'selesai').length,
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
          >
            <div>
              <h1 className="text-3xl font-extrabold text-[#1E293B]">Dasbor Klien</h1>
              <p className="text-[#475569] mt-1">Kelola pesanan, unduh modul, dan atur profil Anda</p>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-[#475569] font-semibold text-[14px] hover:bg-[#F2F6F4] hover:border-[#3D7A68]/40 hover:text-[#3D7A68] transition-all w-full sm:w-auto"
            >
              <LogOut size={18} />
              Keluar
            </button>
          </motion.div>

          {/* Tabs Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl card-shadow overflow-hidden mb-8"
          >
            <nav className="flex overflow-x-auto" role="tablist">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  role="tab"
                  aria-selected={activeTab === item.id}
                  className={`flex items-center gap-2 px-5 py-4 text-[14px] font-semibold whitespace-nowrap transition-all duration-200 ${
                    activeTab === item.id
                      ? 'text-[#3D7A68] bg-[#3D7A68]/5 border-b-2 border-[#3D7A68] relative'
                      : 'text-[#475569] hover:text-[#3D7A68] hover:bg-[#F2F6F4]'
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                </button>
              ))}
            </nav>
          </motion.div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'overview' && <OverviewTab stats={stats} profile={profile} />}
              {activeTab === 'orders' && <OrdersTab orders={orders} loading={loading} />}
              {activeTab === 'downloads' && <DownloadsTab orders={orders} />}
              {activeTab === 'profile' && (
                <ProfileTab
                  profile={profile}
                  editMode={profileEditMode}
                  setEditMode={setProfileEditMode}
                  form={editForm}
                  setForm={setEditForm}
                  onSave={handleSaveProfile}
                  saving={saving}
                  saveError={saveError}
                  saveSuccess={saveSuccess}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </>
  );
}

function OverviewTab({ stats, profile }: { stats: Record<string, number>; profile: Profile | null }) {
  const statCards = [
    { label: 'Total Pesanan', value: stats.total, icon: Package, color: '#3D7A68', bg: '#F0F7F4' },
    { label: 'Menunggu', value: stats.pending, icon: Clock, color: '#E68A49', bg: '#FDF4EC' },
    { label: 'Diproses', value: stats.processing, icon: Loader2, color: '#3D7A68', bg: '#F0F7F4' },
    { label: 'Selesai', value: stats.completed, icon: CheckCircle2, color: '#22C55E', bg: '#F0FDF4' },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <motion.div
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        {statCards.map((stat) => (
          <motion.div
            key={stat.label}
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } }}
            className="bg-white rounded-2xl p-6 card-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[13px] text-[#475569] font-medium mb-1">{stat.label}</p>
                <p className="text-3xl font-extrabold text-[#1E293B]">{stat.value}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: stat.bg }}>
                <stat.icon size={22} style={{ color: stat.color }} />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        className="bg-white rounded-2xl p-6 card-shadow"
      >
        <h3 className="font-heading font-700 text-[18px] text-[#1E293B] mb-5">Aksi Cepat</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          <Link
            to="/hasil-karya"
            className="p-5 rounded-xl border-2 border-[#E2E8F0] hover:border-[#3D7A68] hover:bg-[#3D7A68]/5 transition-all text-center group"
          >
            <PlusCircle size={28} className="mx-auto text-[#3D7A68] mb-3 group-hover:scale-110 transition-transform" />
            <p className="font-semibold text-[#1E293B]">Pesan Modul Baru</p>
            <p className="text-[12px] text-[#475569] mt-1">Jelajahi katalog produk</p>
          </Link>
          <Link
            to="/dashboard?tab=orders"
            className="p-5 rounded-xl border-2 border-[#E2E8F0] hover:border-[#3D7A68] hover:bg-[#3D7A68]/5 transition-all text-center group"
          >
            <History size={28} className="mx-auto text-[#3D7A68] mb-3 group-hover:scale-110 transition-transform" />
            <p className="font-semibold text-[#1E293B]">Lihat Riwayat Pesanan</p>
            <p className="text-[12px] text-[#475569] mt-1">Pantau status pengembangan</p>
          </Link>
          <Link
            to="/dashboard?tab=downloads"
            className="p-5 rounded-xl border-2 border-[#E2E8F0] hover:border-[#3D7A68] hover:bg-[#3D7A68]/5 transition-all text-center group"
          >
            <Download size={28} className="mx-auto text-[#3D7A68] mb-3 group-hover:scale-110 transition-transform" />
            <p className="font-semibold text-[#1E293B]">Unduh Modul</p>
            <p className="text-[12px] text-[#475569] mt-1">Akses file produk selesai</p>
          </Link>
        </div>
      </motion.div>

      {/* Profile Summary */}
      {profile && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          className="bg-white rounded-2xl p-6 card-shadow"
        >
          <h3 className="font-heading font-700 text-[18px] text-[#1E293B] mb-5">Ringkasan Profil</h3>
          <div className="grid sm:grid-cols-3 gap-6">
            <ProfileInfoRow icon={User} label="Nama" value={profile.full_name} />
            <ProfileInfoRow icon={Building2} label="Institusi" value={profile.institution || '—'} />
            <ProfileInfoRow icon={Mail} label="Email" value={profile.id} />
            <ProfileInfoRow icon={Phone} label="WhatsApp" value={profile.whatsapp || '—'} />
            <ProfileInfoRow icon={LayoutDashboard} label="Peran" value={profile.role === 'admin' ? 'Administrator' : 'Klien'} />
          </div>
        </motion.div>
      )}
    </div>
  );
}

function ProfileInfoRow({ icon: Icon, label, value }: { icon: React.ComponentType<{ size?: number }>; label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2 text-[13px] text-[#475569]">
        <Icon size={16} />
        <span className="font-medium text-[#1E293B]">{label}</span>
      </div>
      <p className="text-[14px] text-[#1E293B] ml-6">{value}</p>
    </div>
  );
}

function OrdersTab({ orders, loading }: { orders: OrderRequest[]; loading: boolean }) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-12 card-shadow text-center">
        <div className="w-8 h-8 border-3 border-[#3D7A68] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#475569]">Memuat pesanan...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-12 card-shadow text-center"
      >
        <Package size={48} className="mx-auto text-[#CBD5E1] mb-4" />
        <h3 className="text-xl font-semibold text-[#1E293B] mb-2">Belum Ada Pesanan</h3>
        <p className="text-[#475569] mb-6">Mulai pesan modul pembelajaran interaktif untuk kebutuhan kelas Anda.</p>
        <Link
          to="/hasil-karya"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3D7A68] text-white font-semibold hover:bg-[#2D5C4E] transition-all"
        >
          Jelajahi Katalog
          <ChevronDown size={16} />
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl card-shadow overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="w-full" role="table">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#FAF9F6]">
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider">Pesanan</th>
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider hidden md:table-cell">Jenis Paket</th>
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider hidden lg:table-cell">Detail Mata Pelajaran</th>
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider">Status</th>
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider hidden sm:table-cell">Tanggal</th>
              <th className="px-5 py-4 text-right text-[12px] font-semibold text-[#475569] uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-[#E2E8F0]/50 hover:bg-[#FAF9F6] transition-colors">
                <td className="px-5 py-4">
                  <div>
                    <p className="font-semibold text-[14px] text-[#1E293B">#{order.id.slice(0, 8).toUpperCase()}</p>
                    <p className="text-[12px] text-[#475569]">ID: {order.id}</p>
                  </div>
                </td>
                <td className="px-5 py-4 hidden md:table-cell">
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#3D7A68]/10 text-[#3D7A68] capitalize">
                    {order.package_type.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-5 py-4 hidden lg:table-cell text-[13px] text-[#475569] max-w-xs truncate">
                  {order.subject || '—'}
                </td>
                <td className="px-5 py-4">
                  <OrderStatusBadge status={order.status} />
                </td>
                <td className="px-5 py-4 hidden sm:table-cell text-[13px] text-[#475569]">
                  {new Date(order.created_at).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </td>
                <td className="px-5 py-4 text-right">
                  <button className="text-[13px] font-semibold text-[#3D7A68] hover:text-[#2D5C4E] transition-colors flex items-center justify-end gap-1">
                    Detail
                    <ChevronDown size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

function OrderStatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] || { label: status, color: '#64748B', bg: '#F1F5F9', icon: AlertCircle };
  const Icon = config.icon;
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold" style={{ background: config.bg, color: config.color }}>
      <Icon size={12} />
      {config.label}
    </span>
  );
}

function DownloadsTab({ orders }: { orders: OrderRequest[] }) {
  const completedOrders = orders.filter((o) => o.status === 'selesai');

  if (completedOrders.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-12 card-shadow text-center"
      >
        <Download size={48} className="mx-auto text-[#CBD5E1] mb-4" />
        <h3 className="text-xl font-semibold text-[#1E293B] mb-2">Belum Ada Modul Siap Unduh</h3>
        <p className="text-[#475569] mb-6">Modul akan tersedia di sini setelah pesanan berstatus "Selesai".</p>
        <Link
          to="/hasil-karya"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3D7A68] text-white font-semibold hover:bg-[#2D5C4E] transition-all"
        >
          Jelajahi Katalog
          <ChevronDown size={16} />
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {completedOrders.map((order) => (
        <motion.div
          key={order.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-2xl p-5 card-shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-[#3D7A68]/10 flex items-center justify-center flex-shrink-0">
              <Download size={24} className="text-[#3D7A68]" />
            </div>
            <div>
              <p className="font-semibold text-[14px] text-[#1E293B]">Modul: {order.subject || '—'}</p>
              <p className="text-[12px] text-[#475569]">Pesanan #{order.id.slice(0, 8).toUpperCase()} • {new Date(order.updated_at).toLocaleDateString('id-ID')}</p>
            </div>
          </div>
          <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3D7A68] text-white font-semibold text-[14px] hover:bg-[#2D5C4E] transition-all w-full sm:w-auto">
            <Download size={16} />
            Unduh Sekarang
          </button>
        </motion.div>
      ))}
    </motion.div>
  );
}

function ProfileTab({
  profile,
  editMode,
  setEditMode,
  form,
  setForm,
  onSave,
  saving,
  saveError,
  saveSuccess,
}: {
  profile: Profile | null;
  editMode: boolean;
  setEditMode: (v: boolean) => void;
  form: { full_name: string; institution: string; whatsapp: string };
  setForm: React.Dispatch<React.SetStateAction<{ full_name: string; institution: string; whatsapp: string }>>;
  onSave: (e: React.FormEvent) => void;
  saving: boolean;
  saveError: string | null;
  saveSuccess: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 card-shadow max-w-2xl"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-heading font-700 text-[18px] text-[#1E293B]">Pengaturan Profil</h3>
        {editMode ? (
          <button
            onClick={() => setEditMode(false)}
            className="text-[14px] font-semibold text-[#475569] hover:text-[#3D7A68] transition-colors"
          >
            Batal
          </button>
        ) : (
          <button
            onClick={() => setEditMode(true)}
            className="text-[14px] font-semibold text-[#3D7A68] hover:text-[#2D5C4E] transition-colors"
          >
            Edit Profil
          </button>
        )}
      </div>

      {saveSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] flex items-center gap-3"
        >
          <CheckCircle2 size={20} className="text-[#22C55E]" />
          <p className="text-[13px] text-[#166534]">Profil berhasil diperbarui!</p>
        </motion.div>
      )}

      {saveError && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] flex items-center gap-3"
        >
          <AlertCircle size={20} className="text-[#EF4444]" />
          <p className="text-[13px] text-[#EF4444]">{saveError}</p>
        </motion.div>
      )}

      <form onSubmit={onSave} className="space-y-5">
        <div>
          <label htmlFor="full_name" className="block text-[12px] font-semibold text-[#1E293B] mb-1.5">
            Nama Lengkap <span className="text-[#EF4444]">*</span>
          </label>
          <input
            type="text"
            id="full_name"
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-[14px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#3D7A68]/20 focus:border-[#3D7A68] transition-all"
            disabled={!editMode || saving}
          />
        </div>

        <div>
          <label htmlFor="institution" className="block text-[12px] font-semibold text-[#1E293B] mb-1.5">
            Institusi / Sekolah
          </label>
          <input
            type="text"
            id="institution"
            value={form.institution}
            onChange={(e) => setForm({ ...form, institution: e.target.value })}
            placeholder="Contoh: SMA Negeri 1 Jakarta"
            className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-[14px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#3D7A68]/20 focus:border-[#3D7A68] transition-all"
            disabled={!editMode || saving}
          />
        </div>

        <div>
          <label htmlFor="whatsapp" className="block text-[12px] font-semibold text-[#1E293B] mb-1.5">
            Nomor WhatsApp
          </label>
          <input
            type="tel"
            id="whatsapp"
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            placeholder="Contoh: 081234567890"
            className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-[14px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#3D7A68]/20 focus:border-[#3D7A68] transition-all"
            disabled={!editMode || saving}
          />
        </div>

        {profile && (
          <div className="pt-4 border-t border-[#E2E8F0] space-y-3">
            <p className="text-[12px] text-[#475569]">Informasi Akun (tidak bisa diubah):</p>
            <div className="grid sm:grid-cols-2 gap-3 text-[13px]">
              <div className="p-3 rounded-xl bg-[#FAF9F6]">
                <p className="text-[#475569]">Email</p>
                <p className="font-medium text-[#1E293B] truncate">{profile.id}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#FAF9F6]">
                <p className="text-[#475569]">Peran</p>
                <p className="font-medium text-[#1E293B] capitalize">{profile.role}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#FAF9F6]">
                <p className="text-[#475569]">Bergabung Sejak</p>
                <p className="font-medium text-[#1E293B]">{new Date(profile.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              </div>
            </div>
          </div>
        )}

        {editMode && (
          <button
            type="submit"
            disabled={saving}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#3D7A68] to-[#2D5C4E] text-white font-semibold text-[15px] hover:from-[#2D5C4E] hover:to-[#1E3A30] transition-all duration-200 disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {saving ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Menyimpan...
              </>
            ) : (
              'Simpan Perubahan'
            )}
          </button>
        )}
      </form>
    </motion.div>
  );
}