import { motion } from 'framer-motion';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import Navbar from '../../components/Navbar';
import { products, getProductBySlug, getProductIndexBySlug } from '../../data/products';
import { useState, useEffect, useCallback, useRef } from 'react';

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6 },
};

const COLORS = ['#2E6F5E', '#E67E22', '#2E6F5E']; // emerald, warm orange, emerald

export default function ProductDetail() {
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || '');
  const productIndex = getProductIndexBySlug(slug || '');

  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  if (!product) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-[#FAF9F6] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center px-4"
          >
            <h1 className="text-3xl font-extrabold text-[#1E293B] mb-4">Produk Tidak Ditemukan</h1>
            <p className="text-[#475569] mb-8">Produk yang Anda cari tidak ada atau telah dihapus.</p>
            <Link to="/hasil-karya" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3D7A68] text-white font-semibold hover:bg-[#2D5C4E] transition-all">
              <ArrowLeft size={16} />
              Kembali ke Katalog
            </Link>
          </motion.div>
        </main>
      </>
    );
  }

  const handleNextProduct = useCallback(() => {
    if (isAnimating) return;
    const nextIndex = (productIndex + 1) % products.length;
    setIsAnimating(true);
    navigate(`/hasil-karya/${products[nextIndex].slug}`);
    setTimeout(() => setIsAnimating(false), 500);
  }, [productIndex, navigate, isAnimating]);

  const handlePrevProduct = useCallback(() => {
    if (isAnimating) return;
    const prevIndex = (productIndex - 1 + products.length) % products.length;
    setIsAnimating(true);
    navigate(`/hasil-karya/${products[prevIndex].slug}`);
    setTimeout(() => setIsAnimating(false), 500);
  }, [productIndex, navigate, isAnimating]);

  const handleSwipe = useCallback((direction: 'left' | 'right') => {
    if (direction === 'left') {
      if (activeFeatureIndex < product.features.length - 1) {
        setActiveFeatureIndex(activeFeatureIndex + 1);
      } else {
        handleNextProduct();
      }
    } else {
      if (activeFeatureIndex > 0) {
        setActiveFeatureIndex(activeFeatureIndex - 1);
      } else {
        handlePrevProduct();
      }
    }
  }, [activeFeatureIndex, product.features.length, handleNextProduct, handlePrevProduct]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      handleSwipe(diff > 0 ? 'left' : 'right');
    }
    setTouchStartX(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') handleSwipe('right');
    if (e.key === 'ArrowRight') handleSwipe('left');
  };

  // Set active feature based on URL on mount
  useEffect(() => {
    setActiveFeatureIndex(0);
  }, [slug]);

  const prevProductSlug = products[(productIndex - 1 + products.length) % products.length].slug;
  const nextProductSlug = products[(productIndex + 1) % products.length].slug;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FAF9F6]" onKeyDown={handleKeyDown} tabIndex={0}>
        {/* Breadcrumb */}
        <section className="py-6 bg-white border-b border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-[14px]" aria-label="Breadcrumb">
              <Link to="/" className="text-[#475569] hover:text-[#3D7A68] transition-colors">Beranda</Link>
              <span className="text-[#CBD5E1]">/</span>
              <Link to="/hasil-karya" className="text-[#475569] hover:text-[#3D7A68] transition-colors">Hasil Karya</Link>
              <span className="text-[#CBD5E1]">/</span>
              <span className="text-[#1E293B] font-medium truncate max-w-[200px]">{product.title}</span>
            </nav>
          </div>
        </section>

        {/* Hero Section with Product Index & Prev/Next Product Buttons */}
        <section className="py-12 bg-[#FAF9F6] relative overflow-hidden">
          <div className="grid-pattern absolute inset-0 pointer-events-none" />
          <div className="absolute top-0 right-0 w-full h-full max-w-[600px] max-h-[600px] bg-gradient-to-bl from-[#2E6F5E]/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-full h-full max-w-[500px] max-h-[500px] bg-gradient-to-tr from-[#E67E22]/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div {...fadeUp} className="mb-12">
              <div className="flex items-center justify-end mb-6">
                <div className="flex items-center gap-3 text-[#1E293B] font-mono text-[14px] font-medium">
                  {/* Previous Product Button */}
                  <Link
                    to={`/hasil-karya/${prevProductSlug}`}
                    className="w-8 h-8 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center text-[#3D7A68] hover:bg-[#F2F6F4] hover:border-[#3D7A68] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed card-shadow"
                    aria-label="Produk sebelumnya"
                  >
                    <ChevronLeft size={18} strokeWidth={2.5} />
                  </Link>
                  <span className="text-[#CBD5E1]">{productIndex + 1}</span>
                  <span className="text-[#CBD5E1]">/</span>
                  <span>{products.length}</span>
                  {/* Next Product Button */}
                  <Link
                    to={`/hasil-karya/${nextProductSlug}`}
                    className="w-8 h-8 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center text-[#3D7A68] hover:bg-[#F2F6F4] hover:border-[#3D7A68] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed card-shadow"
                    aria-label="Produk selanjutnya"
                  >
                    <ChevronRight size={18} strokeWidth={2.5} />
                  </Link>
                </div>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E293B] leading-[1.1] mb-4">
                {product.title}
              </h1>
              <p className="text-[17px] text-[#475569] leading-relaxed max-w-2xl">
                {product.tagline}
              </p>
            </motion.div>

            {/* Main Content: Two-column layout with strict 12-col grid */}
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* LEFT COLUMN: Feature List (3 items) - col-span-5 */}
              <div className="lg:col-span-5 sticky top-24 space-y-4 order-2 lg:order-1">
                <div className="hidden lg:block">
                  <h2 className="text-2xl font-extrabold text-[#1E293B] mb-6 leading-tight">
                    Fitur <span className="text-[#2E6F5E]" style={{ fontFamily: "'Edu VIC WA NT Hand', cursive", fontWeight: 700 }}>Utama</span>
                  </h2>
                </div>
                <div className="space-y-3">
                  {product.features.map((feature, idx) => (
                    <motion.button
                      key={feature.id}
                      onClick={() => setActiveFeatureIndex(idx)}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full text-left p-5 rounded-2xl transition-all duration-300 flex items-start gap-4 group ${
                        idx === activeFeatureIndex
                          ? 'bg-white card-shadow border-l-4'
                          : 'bg-[#F2F6F4] hover:bg-[#E8F0ED] border-l-4 border-transparent'
                      }`}
                      style={{
                        borderLeftColor: idx === activeFeatureIndex ? COLORS[idx] : 'transparent',
                      }}
                      aria-label={`Fitur ${idx + 1}: ${feature.title}`}
                      aria-current={idx === activeFeatureIndex ? 'true' : 'false'}
                    >
                      <motion.div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                        style={{
                          background: idx === activeFeatureIndex ? `${COLORS[idx]}20` : '#F2F6F4',
                        }}
                        animate={{
                          scale: idx === activeFeatureIndex ? 1.1 : 1,
                          backgroundColor: idx === activeFeatureIndex ? `${COLORS[idx]}20` : '#F2F6F4',
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <Check
                          size={20}
                          strokeWidth={3}
                          className="transition-colors duration-300"
                          style={{
                            color: idx === activeFeatureIndex ? COLORS[idx] : '#CBD5E1',
                          }}
                        />
                      </motion.div>
                      <div className="flex-1 min-w-0">
                        <motion.h3
                          className="font-heading font-700 text-[15px] leading-snug transition-colors duration-300"
                          style={{
                            color: idx === activeFeatureIndex ? COLORS[idx] : '#1E293B',
                          }}
                        >
                          {feature.title}
                        </motion.h3>
                        <p className="text-[13px] text-[#475569] leading-relaxed mt-1 line-clamp-2">
                          {feature.description}
                        </p>
                      </div>
                      <motion.div
                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                        style={{
                          background: idx === activeFeatureIndex ? COLORS[idx] : 'transparent',
                          border: idx === activeFeatureIndex ? 'none' : '2px solid #CBD5E1',
                        }}
                        animate={{
                          backgroundColor: idx === activeFeatureIndex ? COLORS[idx] : 'transparent',
                          borderColor: idx === activeFeatureIndex ? COLORS[idx] : '#CBD5E1',
                        }}
                      >
                        {idx === activeFeatureIndex && (
                          <motion.span
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                          >
                            <Check size={14} strokeWidth={4} className="text-white" />
                          </motion.span>
                        )}
                      </motion.div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* RIGHT COLUMN: 3-Phone Carousel - col-span-7 */}
              <div className="lg:col-span-7 flex flex-col items-center overflow-hidden order-1 lg:order-2">
                {/* Header with proper spacing */}
                <div className="hidden lg:block w-full mb-8">
                  <h2 className="text-2xl font-extrabold text-[#1E293B] mb-2 leading-tight">
                    Tampilan <span className="text-[#E67E22]" style={{ fontFamily: "'Edu VIC WA NT Hand', cursive", fontWeight: 700 }}>Aplikasi</span>
                  </h2>
                  <p className="text-[#475569]">Geser atau klik untuk melihat fitur lain</p>
                </div>

                {/* 3-Phone Center-Elevated Carousel */}
                <div
                  ref={carouselRef}
                  className="relative w-full py-4 flex items-center justify-center min-h-[400px] sm:min-h-[500px]"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  {product.features.map((feature, idx) => {
                    const offset = idx - activeFeatureIndex;
                    const isActive = idx === activeFeatureIndex;
                    const isLeft = offset === -1 || (offset === 2 && product.features.length === 3);
                    const isRight = offset === 1 || (offset === -2 && product.features.length === 3);

                    return (
                      <motion.div
                        key={feature.id}
                        className={`flex items-center justify-center transition-all duration-300 ${isLeft ? '-mr-2 sm:-mr-4' : ''} ${isRight ? '-ml-2 sm:-ml-4' : ''}`}
                        animate={{
                          zIndex: isActive ? 20 : 10,
                        }}
                      >
                        <motion.img
                          src={feature.image}
                          alt={feature.title}
                          className={`object-contain select-none pointer-events-none relative ${isActive ? 'drop-shadow-2xl' : ''} ${isActive ? 'w-[210px] sm:w-[245px]' : 'w-[150px] sm:w-[175px]'} transition-all duration-300`}
                          style={{
                            cursor: isActive ? 'default' : 'pointer',
                          }}
                          animate={{
                            scale: isActive ? 1 : 0.9,
                            opacity: isActive ? 1 : 0.75,
                            filter: isActive ? 'drop-shadow(0 20px 40px rgba(46, 111, 94, 0.25))' : 'none',
                          }}
                          transition={{
                            type: 'spring',
                            stiffness: 200,
                            damping: 22,
                            duration: 0.5,
                          }}
                          onClick={() => !isActive && setActiveFeatureIndex(idx)}
                          whileTap={{ scale: isActive ? 1 : 0.97 }}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              if (!isActive) setActiveFeatureIndex(idx);
                            }
                          }}
                          aria-label={`Tampilan ${feature.title}`}
                          aria-current={isActive ? 'true' : 'false'}
                        />
                      </motion.div>
                    );
                  })}
                </div>

                {/* Carousel Controls */}
                <div className="flex items-center justify-center gap-4 mt-8 w-full">
                  <motion.button
                    onClick={() => handleSwipe('right')}
                    disabled={isAnimating}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center text-[#3D7A68] hover:bg-[#F2F6F4] hover:border-[#3D7A68] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed card-shadow"
                    aria-label="Fitur sebelumnya"
                  >
                    <ChevronLeft size={22} strokeWidth={2.5} />
                  </motion.button>

                  {/* Dots Indicator */}
                  <div className="flex items-center gap-2">
                    {product.features.map((_, idx) => (
                      <motion.button
                        key={idx}
                        onClick={() => setActiveFeatureIndex(idx)}
                        whileTap={{ scale: 1.2 }}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                          idx === activeFeatureIndex
                            ? 'w-8'
                            : ''
                        }`}
                        style={{
                          backgroundColor: idx === activeFeatureIndex ? COLORS[idx] : '#CBD5E1',
                        }}
                        aria-label={`Ke fitur ${idx + 1}`}
                        aria-current={idx === activeFeatureIndex ? 'true' : 'false'}
                      />
                    ))}
                  </div>

                  <motion.button
                    onClick={() => handleSwipe('left')}
                    disabled={isAnimating}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center text-[#3D7A68] hover:bg-[#F2F6F4] hover:border-[#3D7A68] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed card-shadow"
                    aria-label="Fitur selanjutnya"
                  >
                    <ChevronRight size={22} strokeWidth={2.5} />
                  </motion.button>
                </div>

              </div>
            </motion.div>
          </div>
        </section>

        {/* Product Navigation (Prev/Next Product) - kept for bottom section too */}
        <section className="py-12 bg-white border-y border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <Link
                to={`/hasil-karya/${prevProductSlug}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#F2F6F4] text-[#3D7A68] font-semibold text-[14px] hover:bg-[#3D7A68]/10 hover:text-[#2D5C4E] transition-all duration-200 group"
                aria-label="Produk sebelumnya"
              >
                <ArrowLeft size={18} />
                <span className="hidden sm:inline">Produk Sebelumnya</span>
              </Link>

              <div className="flex-1 flex justify-center">
                <Link
                  to="/hasil-karya"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#3D7A68] text-[#3D7A68] font-semibold text-[14px] hover:bg-[#3D7A68]/8 transition-all duration-200"
                >
                  Lihat Semua Produk
                  <ArrowRight size={16} />
                </Link>
              </div>

              <Link
                to={`/hasil-karya/${nextProductSlug}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#3D7A68] text-white font-semibold text-[14px] hover:bg-[#2D5C4E] transition-all duration-200 group"
                aria-label="Produk selanjutnya"
              >
                <span className="hidden sm:inline">Produk Selanjutnya</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-white relative">
          <div className="grid-pattern absolute inset-0 pointer-events-none opacity-50" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="bg-gradient-to-r from-[#2E6F5E] to-[#3D7A68] rounded-3xl p-8 sm:p-12 lg:p-16 text-center"
            >
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-5">
                Mulai Gunakan <span style={{ fontFamily: "'Edu VIC WA NT Hand', cursive", fontWeight: 700 }}>{product.title}</span> Sekarang
              </h2>
              <p className="text-white/90 text-[16px] leading-relaxed max-w-2xl mx-auto mb-8">
                Dapatkan akses penuh ke semua fitur interaktif, simulasi, dan kuis gamifikasi untuk kelas Anda.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#E67E22] text-white font-semibold text-[15px] hover:bg-[#C97030] transition-all duration-200 hover:scale-105 shadow-lg shadow-[#E67E22]/30"
                >
                  {product.category === 'Kustom' || product.category === 'Game-based' ? 'Konsultasi & Pesan' : 'Beli & Akses Sekarang'}
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/hasil-karya"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white/50 text-white font-semibold text-[15px] hover:bg-white/10 transition-all duration-200"
                >
                  <ArrowLeft size={18} />
                  Lihat Produk Lain
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}

