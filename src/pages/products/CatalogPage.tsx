import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Filter, Tag } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { products, categories, type Product } from '../../data/products';
import { useState } from 'react';

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6 },
};

export default function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [filteredProducts] = useState(products);

  const categoryList = ['Semua', ...categories];

  const handleCategoryClick = (cat: string) => {
    setActiveCategory(cat);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FAF9F6]">
        {/* Page Header */}
        <section className="py-20 bg-[#FAF9F6] relative overflow-hidden">
          <div className="grid-pattern absolute inset-0 pointer-events-none" />
          <div className="absolute top-0 right-0 w-full h-full max-w-[600px] max-h-[600px] bg-gradient-to-bl from-[#3D7A68]/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-full h-full max-w-[500px] max-h-[500px] bg-gradient-to-tr from-[#E68A49]/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div {...fadeUp} className="text-center max-w-3xl mx-auto">
              <span className="inline-block px-4 py-1.5 rounded-full text-[13px] font-semibold text-[#3D7A68] bg-[#3D7A68]/10 mb-5" style={{ fontFamily: "'Edu VIC WA NT Hand', cursive", fontWeight: 700 }}>
                Katalog Produk
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1E293B] leading-[1.1] mb-5">
                Jelajahi Seluruh <span className="text-[#3D7A68]" style={{ fontFamily: "'Edu VIC WA NT Hand', cursive", fontWeight: 700 }}>Hasil Karya</span>
              </h1>
              <p className="text-[17px] text-[#475569] leading-relaxed">
                Temukan media pembelajaran interaktif yang sesuai kebutuhan Anda — dari modul siap pakai hingga solusi kustom untuk institusi.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-white border-y border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Filter size={18} className="text-[#3D7A68]" />
              {categoryList.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className={`px-5 py-2 rounded-full text-[14px] font-semibold transition-all duration-200 ${
                    activeCategory === cat
                      ? 'bg-[#3D7A68] text-white shadow-sm'
                      : 'bg-[#F2F6F4] text-[#475569] hover:bg-[#3D7A68]/10 hover:text-[#3D7A68]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16 bg-[#FAF9F6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.1 } },
              }}
            >
              {filteredProducts
                .filter((p) => activeCategory === 'Semua' || p.category === activeCategory)
                .map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
            </motion.div>

            {filteredProducts.filter((p) => activeCategory === 'Semua' || p.category === activeCategory).length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-16"
              >
                <Tag size={48} className="mx-auto text-[#CBD5E1] mb-4" />
                <h3 className="text-xl font-semibold text-[#1E293B] mb-2">Tidak ada produk di kategori ini</h3>
                <p className="text-[#475569]">Coba pilih kategori lain atau hubungi kami untuk request modul kustom.</p>
              </motion.div>
            )}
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
              className="bg-gradient-to-r from-[#3D7A68] to-[#2D5C4E] rounded-3xl p-8 sm:p-12 lg:p-16 text-center"
            >
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-5">
                Butuh Modul yang <span style={{ fontFamily: "'Edu VIC WA NT Hand', cursive", fontWeight: 700 }}>Khusus</span> untuk Kelas Anda?
              </h2>
              <p className="text-white/90 text-[16px] leading-relaxed max-w-2xl mx-auto mb-8">
                Kami siap merancang media pembelajaran kustom sesuai RPP, Modul Ajar, atau kebutuhan presentasi Anda. Gratis konsultasi konsep!
              </p>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#E68A49] text-white font-semibold text-[15px] hover:bg-[#C97030] transition-all duration-200 hover:scale-105 amber-shadow"
              >
                Pesan Modul Kustom
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ProductCard({ product }: { product: Product }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.article variants={cardVariants} className="group bg-white rounded-3xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-500 h-full flex flex-col">
      <Link to={`/hasil-karya/${product.slug}`} className="block h-full">
        {/* Image */}
        <div className="relative h-[320px] overflow-hidden bg-[#F2F6F4]">
          <img
            src={product.mainImage}
            alt={product.title}
            className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-[#3D7A68] backdrop-blur-sm">
              {product.category}
            </span>
          </div>
          {/* Custom Badge */}
          {product.isCustom && (
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#E68A49]/95 text-white backdrop-blur-sm">
                Kustom
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-heading font-700 text-[18px] text-[#1E293B] mb-2.5 leading-snug group-hover:text-[#3D7A68] transition-colors">
            {product.title}
          </h3>
          <p className="text-[14px] text-[#475569] leading-relaxed mb-4 flex-1">
            {product.shortDescription}
          </p>

          {/* Features Preview */}
          <ul className="space-y-2 mb-5">
            {product.features.slice(0, 3).map((feature) => (
              <li key={feature.id} className="flex items-start gap-2 text-[13px] text-[#475569]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3D7A68] mt-2 flex-shrink-0" />
                <span>{feature.title}</span>
              </li>
            ))}
            {product.features.length > 3 && (
              <li className="flex items-start gap-2 text-[13px] text-[#3D7A68] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3D7A68] mt-2 flex-shrink-0" />
                <span>+{product.features.length - 3} fitur lainnya</span>
              </li>
            )}
          </ul>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-[#F2F6F4]">
            <span className={`font-semibold text-[15px] ${product.price ? 'text-[#3D7A68]' : 'text-[#E68A49]'}`}>
              {product.price || 'Harga Custom'}
            </span>
            <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#3D7A68] group-hover:gap-2 transition-all">
              Lihat Detail
              <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}