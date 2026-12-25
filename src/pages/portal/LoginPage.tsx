import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import Navbar from '../../components/Navbar';
import { useAuth } from '../../hooks/useAuth';

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn, signUp, loading: authLoading, profile } = useAuth();

  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!form.email) newErrors.email = 'Email wajib diisi';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Format email tidak valid';
    if (!form.password) newErrors.password = 'Kata sandi wajib diisi';
    else if (form.password.length < 6) newErrors.password = 'Kata sandi minimal 6 karakter';
    if (!isLogin && !form.fullName) newErrors.fullName = 'Nama lengkap wajib diisi';
    if (!isLogin && form.password !== form.confirmPassword) newErrors.confirmPassword = 'Konfirmasi kata sandi tidak cocok';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const redirectParam = new URLSearchParams(location.search).get('redirect') || '/pesan';

      if (isLogin) {
        const { error } = await signIn(form.email, form.password);
        if (error) throw error;

        setSuccess(true);
        setTimeout(() => {
          const role = profile?.role;
          navigate(role === 'admin' ? '/admin' : redirectParam, { replace: true });
        }, 1500);
      } else {
        const { user: newUser, session: newSession, error } = await signUp(form.email, form.password, form.fullName);
        if (error) throw error;

        if (!newSession && newUser) {
          setSubmitError('Pendaftaran berhasil! Silakan cek kotak masuk email Anda untuk konfirmasi sebelum masuk (atau nonaktifkan \'Confirm email\' di pengaturan Supabase).');
          setIsLogin(true);
          return;
        }

        setSuccess(true);
        setTimeout(() => {
          navigate(redirectParam, { replace: true });
        }, 1500);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Terjadi kesalahan. Silakan coba lagi.';
      setSubmitError(message.includes('Email not confirmed')
        ? 'Email belum dikonfirmasi. Cek kotak masuk/spam email Anda untuk tautan verifikasi, atau konfirmasi akun di dashboard Supabase.'
        : message);
    } finally {
      setSubmitting(false);
    }
  };

  const switchMode = () => {
    setIsLogin((prev) => !prev);
    setErrors({});
    setSubmitError(null);
    setSuccess(false);
  };

  if (success) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-[#FAF9F6] flex items-center justify-center py-12 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md"
          >
            <div className="bg-white rounded-3xl p-8 sm:p-10 card-shadow text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="w-16 h-16 rounded-full bg-[#3D7A68]/10 flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 size={32} className="text-[#3D7A68]" />
              </motion.div>
              <h2 className="text-2xl font-extrabold text-[#1E293B] mb-2">
                {isLogin ? 'Selamat Datang Kembali!' : 'Akun Berhasil Dibuat!'}
              </h2>
              <p className="text-[#475569] mb-6">
                {isLogin ? 'Mengarahkan Anda ke dasbor...' : 'Silakan cek email untuk verifikasi, lalu login.'}
              </p>
              <div className="w-8 h-8 border-3 border-[#3D7A68] border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          </motion.div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FAF9F6] flex items-center justify-center pt-24 pb-12 px-4 relative overflow-hidden">
        {/* Background decorations */}
        <div className="grid-pattern absolute inset-0 pointer-events-none opacity-50" />
        <div className="absolute top-0 right-0 w-full h-full max-w-[500px] max-h-[500px] bg-gradient-to-bl from-[#3D7A68]/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-full h-full max-w-[400px] max-h-[400px] bg-gradient-to-tr from-[#E68A49]/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-sm relative z-10"
        >
          {/* Card */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 card-shadow relative overflow-hidden">
            {/* Top accent bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#3D7A68] to-[#E68A49]" />

            {/* Header */}
            <motion.div variants={itemVariants} className="text-center mb-8">
              <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
                <img src="/logo.png" alt="Mabe Productions" className="w-9 h-9 object-contain rounded-xl" />
                <span className="font-heading font-700 text-[18px] text-[#1E293B]">
                  Mabe <span className="text-[#3D7A68]">Productions</span>
                </span>
              </Link>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B] leading-tight mb-2">
                {isLogin ? 'Masuk ke Akun Anda' : 'Buat Akun Baru'}
              </h1>
              <p className="text-[#475569]">
                {isLogin
                  ? 'Masuk untuk mengakses dasbor, kelola pesanan, dan unduh modul.'
                  : 'Daftar untuk memulai pemesanan modul kustom dan mengakses portal klien.'}
              </p>
            </motion.div>

            {/* Error Alert */}
            {submitError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] flex items-start gap-3"
              >
                <AlertCircle size={20} className="text-[#EF4444] flex-shrink-0 mt-0.5" />
                <p className="text-[13px] text-[#EF4444]">{submitError}</p>
              </motion.div>
            )}

            {/* Form */}
            <AnimatePresence mode="wait">
              <motion.form
                key={isLogin ? 'login' : 'register'}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                {!isLogin && (
                  <motion.div variants={itemVariants}>
                    <label htmlFor="fullName" className="block text-[12px] font-semibold text-[#1E293B] mb-1.5">
                      Nama Lengkap
                    </label>
                    <div className="relative">
                      <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border transition-all ${
                          errors.fullName
                            ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/20'
                            : 'border-[#E2E8F0] focus:border-[#3D7A68] focus:ring-[#3D7A68]/20'
                        } text-[14px] text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2"
                        disabled={submitting || authLoading}
                        autoComplete="name"
                      />
                    </div>
                    {errors.fullName && (
                      <p className="mt-1.5 text-[12px] text-[#EF4444] flex items-center gap-1">
                        <AlertCircle size={12} />
                        {errors.fullName}
                      </p>
                    )}
                  </motion.div>
                )}

                <motion.div variants={itemVariants}>
                  <label htmlFor="email" className="block text-[12px] font-semibold text-[#1E293B] mb-1.5">
                    Email
                  </label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Contoh: budi@sekolah.sch.id"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl border transition-all ${
                        errors.email
                          ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/20'
                          : 'border-[#E2E8F0] focus:border-[#3D7A68] focus:ring-[#3D7A68]/20'
                      } text-[14px] text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2"
                      disabled={submitting || authLoading}
                      autoComplete="email"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1.5 text-[12px] text-[#EF4444] flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.email}
                    </p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label htmlFor="password" className="block text-[12px] font-semibold text-[#1E293B] mb-1.5">
                    Kata Sandi
                  </label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      name="password"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder="Minimal 6 karakter"
                      className="w-full pl-11 pr-12 py-3.5 rounded-xl border transition-all ${
                        errors.password
                          ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/20'
                          : 'border-[#E2E8F0] focus:border-[#3D7A68] focus:ring-[#3D7A68]/20'
                      } text-[14px] text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2"
                      disabled={submitting || authLoading}
                      autoComplete={isLogin ? 'current-password' : 'new-password'}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#3D7A68] transition-colors"
                      aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1.5 text-[12px] text-[#EF4444] flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.password}
                    </p>
                  )}
                </motion.div>

                {!isLogin && (
                  <motion.div variants={itemVariants}>
                    <label htmlFor="confirmPassword" className="block text-[12px] font-semibold text-[#1E293B] mb-1.5">
                      Konfirmasi Kata Sandi
                    </label>
                    <div className="relative">
                      <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        id="confirmPassword"
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                        placeholder="Ulangi kata sandi"
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border transition-all ${
                          errors.confirmPassword
                            ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/20'
                            : 'border-[#E2E8F0] focus:border-[#3D7A68] focus:ring-[#3D7A68]/20'
                        } text-[14px] text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2"
                        disabled={submitting || authLoading}
                        autoComplete="new-password"
                      />
                    </div>
                    {errors.confirmPassword && (
                      <p className="mt-1.5 text-[12px] text-[#EF4444] flex items-center gap-1">
                        <AlertCircle size={12} />
                        {errors.confirmPassword}
                      </p>
                    )}
                  </motion.div>
                )}

                <motion.div variants={itemVariants}>
                  <button
                    type="submit"
                    disabled={submitting || authLoading}
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#3D7A68] to-[#2D5C4E] text-white font-semibold text-[15px] hover:from-[#2D5C4E] hover:to-[#1E3A30] transition-all duration-200 hover:scale-[1.01] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                  >
                    {submitting || authLoading ? (
                      <>
                        <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
                        {isLogin ? 'Memproses...' : 'Mendaftar...'}
                      </>
                    ) : (
                      isLogin ? 'Masuk' : 'Daftar'
                    )}
                  </button>
                </motion.div>
              </motion.form>
            </AnimatePresence>

            {/* Switch Mode */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 text-center text-[14px] text-[#475569]"
            >
              {isLogin ? 'Belum punya akun?' : 'Sudah punya akun?'} {' '}
              <button
                onClick={switchMode}
                className="font-semibold text-[#3D7A68] hover:text-[#2D5C4E] transition-colors"
              >
                {isLogin ? 'Daftar di sini' : 'Masuk di sini'}
              </button>
            </motion.div>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#E2E8F0]" />
              </div>
              <div className="relative flex justify-center text-[12px] text-[#94A3B8] uppercase tracking-widest">
                <span className="bg-white px-4">Atau</span>
              </div>
            </div>

            {/* Social Login / OAuth placeholders if needed, currently empty */}
            <div className="text-center text-[12px] text-[#94A3B8]">
              Pastikan Anda menggunakan email yang valid untuk verifikasi akun.
            </div>
          </div>
        </motion.div>
      </main>
    </>
  );
}