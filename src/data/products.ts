export interface ProductFeature {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  category: string;
  tagline: string;
  shortDescription: string;
  mainImage: string;
  features: ProductFeature[];
  price?: string;
  isCustom?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'media-bahasa-inggris',
    title: 'Media Pembelajaran Bahasa Inggris',
    category: 'Bahasa Inggris',
    tagline: 'Latihan kosakata, tata bahasa, dan percakapan interaktif berbasis visual dan audio agar siswa lebih cepat paham.',
    shortDescription: 'Latihan kosakata, tata bahasa, dan percakapan interaktif berbasis visual dan audio agar siswa lebih cepat paham.',
    mainImage: '/bhs.png',
    features: [
      {
        id: 'feat-1-1',
        title: 'Dashboard Progres & Lencana',
        description: 'Pantau persentase penyelesaian modul, total poin, quest harian, dan koleksi lencana pencapaian siswa dalam satu layar.',
        image: '/bhs.png',
      },
      {
        id: 'feat-1-2',
        title: 'Kartu Kosakata & Audio Pelafalan',
        description: 'Flashcard kosakata visual lengkap dengan arti kata, contoh kalimat sehari-hari, dan tombol audio untuk melatih pelafalan.',
        image: '/bhs_materi.png',
      },
      {
        id: 'feat-1-3',
        title: 'Kuis Kosakata Koreksi Instan',
        description: 'Latihan pilihan ganda interaktif yang langsung menandai jawaban benar atau salah beserta petunjuk koreksi otomatis.',
        image: '/bhs_latihan.png',
      },
    ],
    price: 'Rp 150.000',
  },
  {
    id: '2',
    slug: 'pembelajaran-astronomi',
    title: 'Pembelajaran Astronomi',
    category: 'Astronomi',
    tagline: 'Eksplorasi tata surya, orbit planet, dan fenomena luar angkasa melalui simulasi visual interaktif di browser.',
    shortDescription: 'Eksplorasi tata surya, orbit planet, dan fenomena luar angkasa melalui simulasi visual interaktif di browser.',
    mainImage: '/astronomi.png',
    features: [
      {
        id: 'feat-2-1',
        title: 'Dashboard Utama',
        description: 'Jelajahi galaksi dengan peta planet interaktif, akses cepat ke modul materi, dan pantau progres misi eksplorasi Anda.',
        image: '/astronomi.png',
      },
      {
        id: 'feat-2-2',
        title: 'Materi: Planet Dalam',
        description: 'Pelajari karakteristik unik planet terestrial seperti Merkurius, Venus, Bumi, dan Mars melalui visualisasi interaktif.',
        image: '/astronomi_materi.png',
      },
      {
        id: 'feat-2-3',
        title: 'Latihan Tata Surya',
        description: 'Uji pemahaman Anda tentang planet, orbit, dan fenomena astronomi dengan kuis menantang dan feedback instan.',
        image: '/astronomi_latihan.png',
      },
    ],
    price: 'Rp 175.000',
  },
  {
    id: '3',
    slug: 'pembelajaran-informatika',
    title: 'Pembelajaran Informatika',
    category: 'Informatika',
    tagline: 'Pengenalan logika algoritma, pemrograman dasar, dan berpikir komputasional lewat latihan interaktif bertahap.',
    shortDescription: 'Pengenalan logika algoritma, pemrograman dasar, dan berpikir komputasional lewat latihan interaktif bertahap.',
    mainImage: '/informatika.png',
    features: [
      {
        id: 'feat-3-1',
        title: 'Beranda Informatika',
        description: 'Pusat pembelajaran coding interaktif: mulai dari dasar algoritma hingga eksplorasi logika pemrograman yang seru.',
        image: '/informatika.png',
      },
      {
        id: 'feat-3-2',
        title: 'Materi Algoritma',
        description: 'Visualisasi blok kode dan alur logika pemrograman yang memudahkan pemahaman konsep dasar informatika secara bertahap.',
        image: '/informatika_materi.png',
      },
      {
        id: 'feat-3-3',
        title: 'Tantangan Coding',
        description: 'Uji logika Anda dengan tantangan debugging, latihan flowchart, dan misi pemrograman yang mengasah kemampuan problem-solving.',
        image: '/informatika_latihan.png',
      },
    ],
    price: 'Rp 200.000',
  },
  {
    id: '4',
    slug: 'modul-kustom-3-mapel',
    title: 'Modul Kustom 3 Mapel',
    category: 'Kustom',
    tagline: 'Paket media pembelajaran interaktif fleksibel yang mencakup 3 mata pelajaran sesuai kebutuhan kurikulum sekolah.',
    shortDescription: 'Paket media pembelajaran interaktif fleksibel yang mencakup 3 mata pelajaran sesuai kebutuhan kurikulum sekolah.',
    mainImage: '/pixel.png',
    features: [
      {
        id: 'feat-4-1',
        title: 'Menu Utama Retro Pixel-Art',
        description: 'Antarmuka Memory Challenge bertema laboratorium sains yang ringan dengan akses cepat ke menu kuis dan materi.',
        image: '/pixel.png',
      },
      {
        id: 'feat-4-2',
        title: 'Materi Bacaan Terstruktur',
        description: 'Penyajian ringkasan konsep inti per mata pelajaran (seperti Biologi Sel & Genetik) lengkap dengan ilustrasi dan navigasi halaman.',
        image: '/pixel_materi.png',
      },
      {
        id: 'feat-4-3',
        title: 'Kuis Pemahaman Konsep',
        description: 'Latihan soal pilihan ganda bergaya retro untuk menguji pemahaman materi siswa secara langsung di setiap bab.',
        image: '/pixel_latihan.png',
      },
    ],
    isCustom: true,
  },
  {
    id: '5',
    slug: 'modul-berbasis-game',
    title: 'Modul Berbasis Game',
    category: 'Game-based',
    tagline: 'Materi pembelajaran yang dikemas dalam mekanik permainan seru lengkap dengan misi, level, dan sistem skor.',
    shortDescription: 'Materi pembelajaran yang dikemas dalam mekanik permainan seru lengkap dengan misi, level, dan sistem skor.',
    mainImage: '/game.png',
    features: [
      {
        id: 'feat-5-1',
        title: 'Misi Petualangan',
        description: 'Mulai petualangan belajar Anda: pilih misi, lihat progres level, dan kumpulkan lencana prestasi dari setiap bab.',
        image: '/game.png',
      },
      {
        id: 'feat-5-2',
        title: 'Mode Mudah (Training)',
        description: 'Kuasai dasar-dasar konsep pelajaran melalui tantangan santai dan naratif misi yang membimbing Anda selangkah demi selangkah.',
        image: '/game_mudah.png',
      },
      {
        id: 'feat-5-3',
        title: 'Mode Sulit (Boss Fight)',
        description: 'Tantang diri Anda dengan misi level Boss yang menguji pemahaman mendalam tentang materi pelajaran dalam simulasi gamifikasi.',
        image: '/game_sulit.png',
      },
    ],
    isCustom: true,
  },
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find((p) => p.slug === slug);
};

export const getProductByIndex = (index: number): Product | undefined => {
  return products[index];
};

export const getProductIndexBySlug = (slug: string): number => {
  return products.findIndex((p) => p.slug === slug);
};

export const categories = Array.from(new Set(products.map((p) => p.category)));