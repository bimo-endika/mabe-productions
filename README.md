# Mabe Productions

Landing page modern untuk Mabe Productions — menyediakan media pembelajaran interaktif (animasi, simulasi praktikum virtual, kuis gamifikasi) untuk siswa, guru, dan institusi pendidikan di Indonesia.

## ✨ Fitur Utama

- **Hero Section** dengan CTA interaktif dan trust indicators
- **Keunggulan Produk** — 4 benefit cards dengan animasi scroll-reveal
- **Hasil Karya / Portfolio** — Showcase modul interaktif dengan highlight fitur
- **Perjalanan & Milestone** — Animated counters + scroll-linked vertical timeline
- **Paket Layanan** — 3 pricing cards (Siap Pakai, Kustom, Institusi) dengan highlight "Favorit"
- **FAQ Accordion** — Pertanyaan umum dengan animasi buka/tutup
- **Formulir Konsultasi** — Validasi client-side, success state, redirect ke WhatsApp
- **Responsive Navbar** — Glassmorphic sticky nav, progress scroll bar, mobile drawer
- **Footer** — Brand, navigasi cepat, kontak, jam layanan

## 🛠 Tech Stack

- **Framework**: React 19 + TypeScript (Vite)
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Design System**: @porsche-design-system/components-react
- **Linting**: ESLint + TypeScript ESLint
- **Package Manager**: npm

## 🚀 Instalasi & Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 📁 Struktur Proyek

```
src/
├── components/
│   ├── Navbar.tsx      # Sticky glass navbar + mobile menu
│   ├── Hero.tsx        # Hero section dengan interactive card
│   ├── Benefits.tsx    # 4 benefit cards
│   ├── Portfolio.tsx   # Product showcase
│   ├── Milestones.tsx  # Animated counters + timeline
│   ├── Pricing.tsx     # 3 pricing plans
│   ├── FAQ.tsx         # Accordion + consultation form
│   └── Footer.tsx      # Site footer
├── App.tsx             # Main app composition
├── main.tsx            # Entry point
├── index.css           # Tailwind + custom CSS variables
└── vite-env.d.ts       # Vite type declarations

public/
├── phone&laptop.png    # Hero image (desktop)
└── Gemini_Generated_Image_*.png  # Hero image (mobile)
```

## 🎨 Design System

- **Colors**: Sage Green `#3D7A68`, Calm Teal `#317873`, Warm Amber `#E68A49`, Cream `#FAF9F6`, Deep Slate `#1E293B`
- **Typography**: Plus Jakarta Sans (headings), Inter (body)
- **Style**: Generous whitespace, `rounded-2xl/3xl` cards, soft shadows, glassmorphic navbar
- **Motion**: Scroll progress bar, scroll reveals, staggered entrances, animated counters, scroll-linked timeline

## 📝 Catatan

- Formulir konsultasi menggunakan placeholder WhatsApp (`6281234567890`) — ganti dengan nomor asli sebelum deploy
- Tidak ada backend; form handling hanya client-side
- Gambar hero menggunakan placeholder AI-generated — ganti dengan asset asli
- Konten sepenuhnya dalam Bahasa Indonesia, selaras dengan Kurikulum Merdeka

## 📄 Lisensi

© 2024 Mabe Productions. Seluruh hak dilindungi.