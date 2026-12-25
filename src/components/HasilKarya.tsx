import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

export default function HasilKarya() {
  return (
    <section id="hasil-karya" className="py-24 bg-[#FAF9F6] overflow-hidden relative">
      {/* Subtle grid background pattern */}
      <div className="grid-pattern absolute inset-0 pointer-events-none" />
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-full h-full max-w-[600px] max-h-[600px] bg-gradient-to-bl from-[#3D7A68]/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-full max-w-[500px] max-h-[500px] bg-gradient-to-tr from-[#E68A49]/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E293B] leading-[1.1] mb-5">
            Media Pembelajaran Interaktif
            <br />
            <span className="text-[#3D7A68]" style={{ fontFamily: "'Edu VIC WA NT Hand', cursive", fontWeight: 700 }}>Yang Telah Kami Bangun</span>
          </h2>
          <p className="text-[16px] text-[#475569] leading-relaxed">
            Koleksi simulasi, animasi, dan kuis gamifikasi yang sudah digunakan guru dan siswa di berbagai sekolah.
          </p>
        </motion.div>

        {/* Desktop: Infinite Marquee (md ke atas) */}
        <div className="hidden md:block overflow-hidden marquee-container">
          <div className="flex items-end justify-center py-4">
            <div className="animate-marquee-track">
              {[...products, ...products].map((product, index) => (
                <motion.article
                  key={`karya-${product.slug}-${index}`}
                  className="shrink-0 w-[320px] sm:w-[340px] relative rounded-3xl overflow-hidden group cursor-pointer"
                  whileTap={{ scale: 0.98 }}
                >
                  <Link
                    to={`/hasil-karya/${product.slug}`}
                    className="block rounded-3xl overflow-hidden relative card-shadow hover:card-shadow-hover transition-all duration-500"
                    aria-label={`Lihat detail: ${product.title}`}
                  >
                    {/* Image — proporsi layar HP berdiri, penuh tanpa terpotong */}
                    <div className="relative h-[480px] overflow-hidden">
                      <img
                        src={product.mainImage}
                        alt={product.title}
                        className="w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    {/* Hover overlay — hanya muncul saat hover */}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    {/* Judul + rangkuman — hanya muncul saat hover */}
                    <div className="absolute bottom-5 right-5 left-5 z-10 text-right text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <h3 className="font-heading font-700 text-lg leading-snug">{product.title}</h3>
                      <p className="text-sm text-[#CBD5E1] mt-1 leading-relaxed line-clamp-2">
                        {product.tagline}
                      </p>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: Infinite Marquee (sama seperti desktop, ukuran gambar lebih kecil) */}
        <div className="md:hidden overflow-hidden marquee-container">
          <div className="flex items-end justify-center py-4">
            <div className="animate-marquee-track">
              {[...products, ...products].map((product, index) => (
                <motion.article
                  key={`karya-mobile-${product.slug}-${index}`}
                  className="shrink-0 w-[260px] sm:w-[280px] relative rounded-3xl overflow-hidden group cursor-pointer"
                  whileTap={{ scale: 0.98 }}
                >
                  <Link
                    to={`/hasil-karya/${product.slug}`}
                    className="block rounded-3xl overflow-hidden relative card-shadow hover:card-shadow-hover transition-all duration-500"
                    aria-label={`Lihat detail: ${product.title}`}
                  >
                    <div className="relative h-[360px] overflow-hidden">
                      <img
                        src={product.mainImage}
                        alt={product.title}
                        className="w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <div className="absolute bottom-5 right-5 left-5 z-10 text-right text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <h3 className="font-heading font-700 text-[15px] leading-snug">{product.title}</h3>
                      <p className="text-[12px] text-[#CBD5E1] mt-1 leading-relaxed line-clamp-2">
                        {product.tagline}
                      </p>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}