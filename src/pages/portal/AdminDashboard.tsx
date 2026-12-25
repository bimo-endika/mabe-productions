import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Navigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Package,
  Settings,
  LogOut,
  PlusCircle,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Loader2,
  ChevronDown,
  Search,
  Filter,
  Edit,
  Trash2,
  ArrowUpDown,
  FileText,
  TrendingUp,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useAuth } from '../../hooks/useAuth';
import { order as orderApi, product as productApi, profile as profileApi } from '../../lib/supabase';
import type { Profile, OrderRequest, Product } from '../../types/database';

const adminNavItems = [
  { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard },
  { id: 'orders', label: 'Kelola Pesanan', icon: Package },
  { id: 'products', label: 'Kelola Produk', icon: FileText },
  { id: 'users', label: 'Kelola User', icon: Users },
  { id: 'settings', label: 'Pengaturan', icon: Settings },
];

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: React.ComponentType<{ size?: number }> }> = {
  menunggu_konfirmasi_wa: { label: 'Menunggu WA', color: '#E68A49', bg: '#FDF4EC', icon: Clock },
  diproses: { label: 'Diproses', color: '#3D7A68', bg: '#F0F7F4', icon: Loader2 },
  selesai: { label: 'Selesai', color: '#22C55E', bg: '#F0FDF4', icon: CheckCircle2 },
  dibatalkan: { label: 'Dibatalkan', color: '#EF4444', bg: '#FEF2F2', icon: XCircle },
};

const packageTypeLabels: Record<string, string> = {
  gratis: 'Coba Gratis / Simulasi Mini',
  satu_mapel: 'Paket 1 Mata Pelajaran',
  kustom_tiga_mapel: 'Paket Kustom 3 Mapel',
  berbasis_game: 'Modul Berbasis Game',
};

export default function AdminDashboard() {
  const { user, profile, signOut, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [orders, setOrders] = useState<OrderRequest[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [orderFilter, setOrderFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingOrder, setEditingOrder] = useState<OrderRequest | null>(null);
  const [editStatus, setEditStatus] = useState('');

  // Load data on mount
  useEffect(() => {
    if (user && profile?.role === 'admin') {
      loadAllData();
    }
  }, [user, profile]);

  const loadAllData = async () => {
    setLoading(true);
    const [ordersData, productsData, usersData] = await Promise.all([
      orderApi.getAll(),
      productApi.getAll(),
      profileApi.getAll(),
    ]);
    setOrders(ordersData || []);
    setProducts(productsData || []);
    setUsers(usersData || []);
    setLoading(false);
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  const handleOrderStatusChange = async (orderId: string, newStatus: string) => {
    const result = await orderApi.updateStatus(orderId, newStatus as OrderRequest['status']);
    if (result) {
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: newStatus as OrderRequest['status'] } : o)));
      setEditingOrder(null);
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    if (!confirm('Yakin ingin menghapus pesanan ini?')) return;
    const result = await orderApi.delete(orderId);
    if (result) {
      setOrders((prev) => prev.filter((o) => o.id !== orderId));
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm('Yakin ingin menghapus produk ini?')) return;
    const result = await productApi.delete(productId);
    if (result) {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
    }
  };

  const handleToggleProductActive = async (productItem: Product) => {
    const result = await productApi.update(productItem.id, { is_active: !productItem.is_active });
    if (result) {
      setProducts((prev) => prev.map((p) => (p.id === productItem.id ? { ...p, is_active: !p.is_active } : p)));
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-[#3D7A68] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user || profile?.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  const filteredOrders = orders.filter((o) => {
    if (orderFilter !== 'all' && o.status !== orderFilter) return false;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        o.id.toLowerCase().includes(query) ||
        (o.subject || '').toLowerCase().includes(query) ||
        o.package_type.toLowerCase().includes(query)
      );
    }
    return true;
  });

  const stats = {
    totalOrders: orders.length,
    pendingOrders: orders.filter((o) => o.status === 'menunggu_konfirmasi_wa').length,
    processingOrders: orders.filter((o) => o.status === 'diproses').length,
    completedOrders: orders.filter((o) => o.status === 'selesai').length,
    totalProducts: products.length,
    activeProducts: products.filter((p) => p.is_active).length,
    totalUsers: users.length,
    adminUsers: users.filter((u) => u.role === 'admin').length,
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
              <h1 className="text-3xl font-extrabold text-[#1E293B]">Dasbor Admin</h1>
              <p className="text-[#475569] mt-1">Kelola pesanan, produk, dan pengguna platform</p>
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
              {adminNavItems.map((item) => (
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
              {activeTab === 'overview' && <OverviewTab stats={stats} recentOrders={orders.slice(0, 5)} />}
              {activeTab === 'orders' && (
                <OrdersTab
                  orders={filteredOrders}
                  loading={loading}
                  filter={orderFilter}
                  setFilter={setOrderFilter}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  editingOrder={editingOrder}
                  setEditingOrder={setEditingOrder}
                  editStatus={editStatus}
                  setEditStatus={setEditStatus}
                  onStatusChange={handleOrderStatusChange}
                  onDelete={handleDeleteOrder}
                />
              )}
              {activeTab === 'products' && (
                <ProductsTab
                  products={products}
                  loading={loading}
                  onToggleActive={handleToggleProductActive}
                  onDelete={handleDeleteProduct}
                />
              )}
              {activeTab === 'users' && <UsersTab users={users} loading={loading} />}
              {activeTab === 'settings' && <SettingsTab />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </>
  );
}

function OverviewTab({ stats, recentOrders }: { stats: Record<string, number>; recentOrders: OrderRequest[] }) {
  const statCards = [
    { label: 'Total Pesanan', value: stats.totalOrders, icon: Package, color: '#3D7A68', bg: '#F0F7F4', trend: '+12%' },
    { label: 'Pesanan Menunggu', value: stats.pendingOrders, icon: Clock, color: '#E68A49', bg: '#FDF4EC', trend: '+5%' },
    { label: 'Sedang Diproses', value: stats.processingOrders, icon: Loader2, color: '#3D7A68', bg: '#F0F7F4', trend: '—' },
    { label: 'Pesanan Selesai', value: stats.completedOrders, icon: CheckCircle2, color: '#22C55E', bg: '#F0FDF4', trend: '+8%' },
    { label: 'Total Produk', value: stats.totalProducts, icon: FileText, color: '#6366F1', bg: '#EEF2FF', trend: '+2' },
    { label: 'Produk Aktif', value: stats.activeProducts, icon: TrendingUp, color: '#0EA5E9', bg: '#F0F9FF', trend: '+1' },
    { label: 'Total Pengguna', value: stats.totalUsers, icon: Users, color: '#F59E0B', bg: '#FFF7ED', trend: '+3' },
    { label: 'Admin', value: stats.adminUsers, icon: Settings, color: '#8B5CF6', bg: '#F5F3FF', trend: '—' },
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
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[13px] text-[#475569] font-medium mb-1">{stat.label}</p>
                <p className="text-3xl font-extrabold text-[#1E293B]">{stat.value}</p>
                <p className="text-[12px] text-[#22C55E] font-medium mt-1 flex items-center gap-1">
                  <ArrowUpDown size={12} />
                  {stat.trend} dari bulan lalu
                </p>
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
        <h3 className="font-heading font-700 text-[18px] text-[#1E293B] mb-5">Aksi Cepat Admin</h3>
        <div className="grid sm:grid-cols-4 gap-4">
          <Link
            to="/dashboard?tab=orders"
            className="p-5 rounded-xl border-2 border-[#E2E8F0] hover:border-[#3D7A68] hover:bg-[#3D7A68]/5 transition-all text-center group"
          >
            <Package size={28} className="mx-auto text-[#3D7A68] mb-3 group-hover:scale-110 transition-transform" />
            <p className="font-semibold text-[#1E293B]">Kelola Pesanan</p>
            <p className="text-[12px] text-[#475569] mt-1">Review & update status</p>
          </Link>
          <Link
            to="/dashboard?tab=products"
            className="p-5 rounded-xl border-2 border-[#E2E8F0] hover:border-[#3D7A68] hover:bg-[#3D7A68]/5 transition-all text-center group"
          >
            <FileText size={28} className="mx-auto text-[#3D7A68] mb-3 group-hover:scale-110 transition-transform" />
            <p className="font-semibold text-[#1E293B]">Kelola Produk</p>
            <p className="text-[12px] text-[#475569] mt-1">Tambah/edit/nonaktifkan</p>
          </Link>
          <Link
            to="/dashboard?tab=users"
            className="p-5 rounded-xl border-2 border-[#E2E8F0] hover:border-[#3D7A68] hover:bg-[#3D7A68]/5 transition-all text-center group"
          >
            <Users size={28} className="mx-auto text-[#3D7A68] mb-3 group-hover:scale-110 transition-transform" />
            <p className="font-semibold text-[#1E293B]">Kelola User</p>
            <p className="text-[12px] text-[#475569] mt-1">Lihat detail & peran</p>
          </Link>
          <Link
            to="/hasil-karya"
            className="p-5 rounded-xl border-2 border-[#E2E8F0] hover:border-[#3D7A68] hover:bg-[#3D7A68]/5 transition-all text-center group"
          >
            <PlusCircle size={28} className="mx-auto text-[#3D7A68] mb-3 group-hover:scale-110 transition-transform" />
            <p className="font-semibold text-[#1E293B]">Lihat Katalog</p>
            <p className="text-[12px] text-[#475569] mt-1">Perspektif klien</p>
          </Link>
        </div>
      </motion.div>

      {/* Recent Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        className="bg-white rounded-2xl p-6 card-shadow"
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-heading font-700 text-[18px] text-[#1E293B]">Pesanan Terbaru</h3>
          <Link to="/dashboard?tab=orders" className="text-[13px] font-semibold text-[#3D7A68] hover:text-[#2D5C4E] flex items-center gap-1">
            Lihat Semua
            <ChevronDown size={14} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E2E8F0]">
                <th className="px-4 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider">Pesanan</th>
                <th className="px-4 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider hidden md:table-cell">User</th>
                <th className="px-4 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider hidden lg:table-cell">Paket</th>
                <th className="px-4 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider hidden sm:table-cell">Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((ord) => (
                <tr key={ord.id} className="border-b border-[#E2E8F0]/50 hover:bg-[#FAF9F6]">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-[14px] text-[#1E293B]">#{ord.id.slice(0, 8).toUpperCase()}</p>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell text-[13px] text-[#475569]">User: {ord.user_id.slice(0, 8)}</td>
                  <td className="px-4 py-3 hidden lg:table-cell text-[13px] text-[#475569] max-w-xs truncate">{ord.subject || '—'}</td>
                  <td className="px-4 py-3"><OrderStatusBadge status={ord.status} /></td>
                  <td className="px-4 py-3 hidden sm:table-cell text-[13px] text-[#475569]">
                    {new Date(ord.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </td>
                </tr>
              ))}
              {recentOrders.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#475569]">Belum ada pesanan</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

function OrdersTab({
  orders,
  loading,
  filter,
  setFilter,
  searchQuery,
  setSearchQuery,
  editingOrder,
  setEditingOrder,
  editStatus,
  setEditStatus,
  onStatusChange,
  onDelete,
}: {
  orders: OrderRequest[];
  loading: boolean;
  filter: string;
  setFilter: (v: string) => void;
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  editingOrder: OrderRequest | null;
  setEditingOrder: (v: OrderRequest | null) => void;
  editStatus: string;
  setEditStatus: (v: string) => void;
  onStatusChange: (id: string, status: string) => void;
  onDelete: (id: string) => void;
}) {
  const statusOptions = ['all', 'menunggu_konfirmasi_wa', 'diproses', 'selesai', 'dibatalkan'];

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-12 card-shadow text-center">
        <div className="w-8 h-8 border-3 border-[#3D7A68] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#475569]">Memuat data...</p>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl card-shadow overflow-hidden">
      {/* Filters */}
      <div className="p-5 border-b border-[#E2E8F0] flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Cari ID, nama modul, atau paket..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E2E8F0] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#3D7A68]/20 focus:border-[#3D7A68]"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-[#94A3B8]" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#3D7A68]/20 focus:border-[#3D7A68] bg-white"
          >
            {statusOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt === 'all' ? 'Semua Status' : statusConfig[opt]?.label || opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full" role="table">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#FAF9F6]">
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider">Pesanan</th>
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider hidden md:table-cell">User ID</th>
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider hidden lg:table-cell">Detail Paket</th>
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider">Status</th>
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider hidden sm:table-cell">Dibuat</th>
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider hidden lg:table-cell">Diperbarui</th>
              <th className="px-5 py-4 text-right text-[12px] font-semibold text-[#475569] uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((ord) => (
              <tr key={ord.id} className="border-b border-[#E2E8F0]/50 hover:bg-[#FAF9F6]">
                <td className="px-5 py-4">
                  <p className="font-semibold text-[14px] text-[#1E293B]">#{ord.id.slice(0, 8).toUpperCase()}</p>
                  <p className="text-[11px] text-[#94A3B8] font-mono">{ord.id}</p>
                </td>
                <td className="px-5 py-4 hidden md:table-cell text-[13px] text-[#475569] font-mono">{ord.user_id.slice(0, 12)}...</td>
                <td className="px-5 py-4 hidden lg:table-cell">
                  <div>
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#3D7A68]/10 text-[#3D7A68] capitalize">
                      {packageTypeLabels[ord.package_type] || ord.package_type}
                    </span>
                    <p className="text-[12px] text-[#475569] mt-1 truncate max-w-xs">{ord.subject || '—'}</p>
                  </div>
                </td>
                <td className="px-5 py-4">
                  {editingOrder?.id === ord.id ? (
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                      onBlur={() => {
                        if (editStatus && editStatus !== ord.status) onStatusChange(ord.id, editStatus);
                        setEditingOrder(null);
                      }}
                      onKeyDown={(e) => e.key === 'Enter' && onStatusChange(ord.id, editStatus)}
                      autoFocus
                      className="px-2 py-1.5 rounded-lg border border-[#E2E8F0] text-[12px] focus:outline-none focus:ring-2 focus:ring-[#3D7A68]/20 focus:border-[#3D7A68] bg-white"
                    >
                      {Object.entries(statusConfig).map(([key, cfg]) => (
                        <option key={key} value={key}>{cfg.label}</option>
                      ))}
                    </select>
                  ) : (
                    <OrderStatusBadge status={ord.status} />
                  )}
                </td>
                <td className="px-5 py-4 hidden sm:table-cell text-[13px] text-[#475569]">
                  {new Date(ord.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                </td>
                <td className="px-5 py-4 hidden lg:table-cell text-[13px] text-[#475569]">
                  {new Date(ord.updated_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {editingOrder?.id === ord.id ? (
                      <>
                        <button
                          onClick={() => onStatusChange(ord.id, editStatus)}
                          className="px-3 py-1.5 rounded-lg bg-[#3D7A68] text-white text-[12px] font-medium hover:bg-[#2D5C4E] transition-colors"
                        >
                          Simpan
                        </button>
                        <button
                          onClick={() => setEditingOrder(null)}
                          className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-[12px] text-[#475569] hover:bg-[#F2F6F4] transition-colors"
                        >
                          Batal
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditingOrder(ord);
                            setEditStatus(ord.status);
                          }}
                          className="p-2 rounded-lg hover:bg-[#F2F6F4] text-[#475569] transition-colors"
                          title="Ubah Status"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => onDelete(ord.id)}
                          className="p-2 rounded-lg hover:bg-[#FEF2F2] text-[#EF4444] transition-colors"
                          title="Hapus"
                        >
                          <Trash2 size={16} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-[#475569]">Tidak ada pesanan yang cocok</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

function ProductsTab({
  products,
  loading,
  onToggleActive,
  onDelete,
}: {
  products: Product[];
  loading: boolean;
  onToggleActive: (product: Product) => void;
  onDelete: (id: string) => void;
}) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-12 card-shadow text-center">
        <div className="w-8 h-8 border-3 border-[#3D7A68] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#475569]">Memuat produk...</p>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-700 text-[18px] text-[#1E293B]">Kelola Produk</h3>
        <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3D7A68] text-white font-semibold text-[14px] hover:bg-[#2D5C4E] transition-all">
          <PlusCircle size={18} />
          Tambah Produk
        </button>
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 card-shadow text-center">
          <FileText size={48} className="mx-auto text-[#CBD5E1] mb-4" />
          <h4 className="text-xl font-semibold text-[#1E293B] mb-2">Belum Ada Produk</h4>
          <p className="text-[#475569] mb-6">Tambah produk pertama untuk memulai katalog.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl card-shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#FAF9F6]">
                  <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider">Produk</th>
                  <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider hidden md:table-cell">Kategori</th>
                  <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider hidden lg:table-cell">Harga</th>
                  <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider">Status</th>
                  <th className="px-5 py-4 text-right text-[12px] font-semibold text-[#475569] uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {products.map((prod) => (
                  <tr key={prod.id} className="border-b border-[#E2E8F0]/50 hover:bg-[#FAF9F6]">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#3D7A68]/10 flex items-center justify-center flex-shrink-0">
                          <FileText size={20} className="text-[#3D7A68]" />
                        </div>
                        <div>
                          <p className="font-semibold text-[14px] text-[#1E293B]">{prod.title}</p>
                          <p className="text-[12px] text-[#475569] truncate max-w-xs">{prod.short_description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className="px-2 py-1 rounded-full text-[11px] font-semibold bg-[#6366F1]/10 text-[#6366F1] capitalize">
                        {prod.category.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell text-[14px] font-semibold text-[#1E293B]">
                      {prod.price || 'Harga Custom'}
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => onToggleActive(prod)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all ${
                          prod.is_active
                            ? 'bg-[#F0FDF4] text-[#22C55E]'
                            : 'bg-[#FEF2F2] text-[#EF4444]'
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${prod.is_active ? 'bg-[#22C55E]' : 'bg-[#EF4444]'}`} />
                        {prod.is_active ? 'Aktif' : 'Nonaktif'}
                      </button>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 rounded-lg hover:bg-[#F2F6F4] text-[#475569] transition-colors" title="Edit">
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => onDelete(prod.id)}
                          className="p-2 rounded-lg hover:bg-[#FEF2F2] text-[#EF4444] transition-colors"
                          title="Hapus"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function UsersTab({ users, loading }: { users: Profile[]; loading: boolean }) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-12 card-shadow text-center">
        <div className="w-8 h-8 border-3 border-[#3D7A68] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#475569]">Memuat pengguna...</p>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl card-shadow overflow-hidden">
      <div className="p-5 border-b border-[#E2E8F0]">
        <h3 className="font-heading font-700 text-[18px] text-[#1E293B]">Kelola Pengguna</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#FAF9F6]">
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider">Pengguna</th>
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider hidden md:table-cell">Institusi</th>
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider hidden lg:table-cell">WhatsApp</th>
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider">Peran</th>
              <th className="px-5 py-4 text-left text-[12px] font-semibold text-[#475569] uppercase tracking-wider hidden sm:table-cell">Bergabung</th>
            </tr>
          </thead>
          <tbody>
            {users.map((usr) => (
              <tr key={usr.id} className="border-b border-[#E2E8F0]/50 hover:bg-[#FAF9F6]">
                <td className="px-5 py-4">
                  <div>
                    <p className="font-semibold text-[14px] text-[#1E293B]">{usr.full_name}</p>
                    <p className="text-[12px] text-[#475569] truncate max-w-xs">{usr.id}</p>
                  </div>
                </td>
                <td className="px-5 py-4 hidden md:table-cell text-[13px] text-[#475569]">{usr.institution || '—'}</td>
                <td className="px-5 py-4 hidden lg:table-cell text-[13px] text-[#475569]">{usr.whatsapp || '—'}</td>
                <td className="px-5 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold ${
                    usr.role === 'admin'
                      ? 'bg-[#F5F3FF] text-[#8B5CF6]'
                      : 'bg-[#F0F7F4] text-[#3D7A68]'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${usr.role === 'admin' ? 'bg-[#8B5CF6]' : 'bg-[#3D7A68]'}`} />
                    {usr.role === 'admin' ? 'Admin' : 'Klien'}
                  </span>
                </td>
                <td className="px-5 py-4 hidden sm:table-cell text-[13px] text-[#475569]">
                  {new Date(usr.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-[#475569]">Belum ada pengguna</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

function SettingsTab() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 card-shadow max-w-2xl">
      <h3 className="font-heading font-700 text-[18px] text-[#1E293B] mb-6">Pengaturan Sistem</h3>
      <div className="space-y-6">
        <div className="p-5 rounded-xl border border-[#E2E8F0]">
          <h4 className="font-semibold text-[14px] text-[#1E293B] mb-2">Informasi Umum</h4>
          <p className="text-[13px] text-[#475569]">Pengaturan umum platform akan ditambahkan di sini (nama perusahaan, logo, kontak, dll).</p>
        </div>
        <div className="p-5 rounded-xl border border-[#E2E8F0]">
          <h4 className="font-semibold text-[14px] text-[#1E293B] mb-2">Notifikasi & Email</h4>
          <p className="text-[13px] text-[#475569]">Konfigurasi template email, notifikasi WhatsApp, dan pengaturan SMTP.</p>
        </div>
        <div className="p-5 rounded-xl border border-[#E2E8F0]">
          <h4 className="font-semibold text-[14px] text-[#1E293B] mb-2">Keamanan</h4>
          <p className="text-[13px] text-[#475569]">Pengaturan 2FA, kebijakan kata sandi, audit log, dan manajemen sesi.</p>
        </div>
        <div className="p-5 rounded-xl border border-[#E2E8F0]">
          <h4 className="font-semibold text-[14px] text-[#1E293B] mb-2">Integrasi</h4>
          <p className="text-[13px] text-[#475569]">Supabase, payment gateway, cloud storage, dan API eksternal lainnya.</p>
        </div>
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