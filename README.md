# 💎 Sistem Pembukuan Toko Emas RAMA

<p align="center">
  <img src="https://img.shields.io/badge/Toko%20Emas-RAMA-gold?style=for-the-badge" alt="Toko Emas RAMA">
  <img src="https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge" alt="Version">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License">
</p>

<p align="center">
  Aplikasi web modern untuk mengelola pembukuan toko emas dengan fitur lengkap untuk transaksi penjualan, pembelian, manajemen stok, dan laporan keuangan.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Font_Awesome-339AF0?style=flat-square&logo=fontawesome&logoColor=white" alt="Font Awesome">
</p>

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
|-------|-----------|
| 📊 **Dashboard** | Ringkasan statistik penjualan, pembelian, dan stok |
| 💰 **Transaksi** | Riwayat semua transaksi dengan filter dan pencarian |
| 🛒 **Penjualan** | Form input penjualan dengan kalkulasi otomatis |
| 🏪 **Pembelian** | Form input pembelian emas dari pelanggan |
| 📦 **Stok Barang** | Manajemen inventaris perhiasan |
| 👥 **Pelanggan** | Database pelanggan dengan riwayat transaksi |
| 📈 **Laporan** | Laporan harian, mingguan, dan bulanan |
| ⚙️ **Pengaturan** | Konfigurasi toko dan harga emas |

### 🎨 UI Components
- ✅ Toast Notifications dengan progress bar
- ✅ Loading overlay dengan animasi
- ✅ Alert & Confirm modals
- ✅ Responsive sidebar navigation
- ✅ Dark mode ready

## 🛠️ Teknologi

| Teknologi | Versi | Keterangan |
|-----------|-------|------------|
| **HTML5** | - | Struktur halaman |
| **Tailwind CSS** | v4.1 | Framework CSS utility-first |
| **JavaScript** | ES6+ | Vanilla JS, tanpa framework |
| **Font Awesome** | v6.x | Icon library (offline) |
| **LocalStorage** | - | Penyimpanan data browser |

## 🚀 Cara Menjalankan

### Metode 1: Buka Langsung (Recommended)

```bash
# Cukup double-click file index.html
# atau buka di browser
```

### Metode 2: Live Server (VS Code)

1. Install extension **Live Server** di VS Code
2. Klik kanan pada `index.html`
3. Pilih **"Open with Live Server"**

### Metode 3: HTTP Server

```bash
# Python
python -m http.server 8000

# Node.js
npx serve

# PHP
php -S localhost:8000
```

## 📁 Struktur Folder

```
manajemen-toko/
├── 📄 index.html              # Entry point utama (SPA)
├── 📄 login.html              # Halaman login
├── 📄 nota.html               # Template cetak nota
├── 📄 README.md               # Dokumentasi
├── 📄 package.json            # NPM dependencies (untuk build CSS)
├── 📄 vite.config.js          # Vite configuration
│
├── 📂 assets/
│   ├── 📂 css/
│   │   ├── 📄 main.css        # Source Tailwind CSS (edit di sini)
│   │   ├── 📄 styles.css      # Built CSS (hasil compile)
│   │   └── 📄 fontawesome.css # Font Awesome styles
│   │
│   ├── 📂 fonts/              # Font Awesome font files
│   │
│   └── 📂 js/
│       ├── 📄 app.js          # Main application & routing
│       ├── 📄 data.js         # Mock data & localStorage
│       └── 📄 utils.js        # Helper functions
│
├── 📂 components/             # Reusable HTML components
│   ├── 📄 sidebar.html
│   └── 📄 header.html
│
└── 📂 pages/                  # Individual page templates
    ├── 📄 dashboard.html
    ├── 📄 transaksi.html
    ├── 📄 penjualan.html
    ├── 📄 pembelian.html
    ├── 📄 stok.html
    ├── 📄 pelanggan.html
    ├── 📄 laporan.html
    └── 📄 pengaturan.html
```

## 🏗️ Arsitektur

Aplikasi ini menggunakan arsitektur **Single Page Application (SPA)** dengan template-based routing:

```
┌─────────────────────────────────────────────────────────┐
│                     index.html                          │
│  ┌─────────────┐  ┌──────────────────────────────────┐  │
│  │   Sidebar   │  │         Main Content             │  │
│  │  Navigation │  │  ┌────────────────────────────┐  │  │
│  │             │  │  │    <template> pages        │  │  │
│  │  Dashboard  │  │  │    loaded dynamically      │  │  │
│  │  Transaksi  │  │  │                            │  │  │
│  │  Penjualan  │  │  │    app.js handles routing  │  │  │
│  │  Pembelian  │  │  │                            │  │  │
│  │  Stok       │  │  └────────────────────────────┘  │  │
│  │  Pelanggan  │  │                                  │  │
│  │  Laporan    │  │                                  │  │
│  │  Pengaturan │  │                                  │  │
│  └─────────────┘  └──────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## 💻 Development

### Prerequisites

- Browser modern (Chrome, Firefox, Edge, Safari)
- Node.js v18+ (hanya untuk build CSS)
- VS Code (recommended)

### Setup Development

```bash
# Clone repository
git clone https://github.com/username/manajemen-toko.git
cd manajemen-toko

# Install dependencies (optional, untuk build CSS)
npm install

# Build CSS (jika edit main.css)
npm run css

# Watch mode (auto-rebuild saat edit)
npm run css:watch
```

### NPM Scripts

| Command | Description |
|---------|-------------|
| `npm run css` | Build Tailwind CSS sekali |
| `npm run css:watch` | Watch mode, auto-rebuild |
| `npm run dev` | Vite dev server (hot reload) |
| `npm run build` | Production build |

### Edit Styling

1. Edit file `assets/css/main.css`
2. Jalankan `npm run css` untuk compile
3. Refresh browser

## 📝 API Reference

### Toast Notifications

```javascript
// Success toast
app.showToast('Data berhasil disimpan!', 'success');

// Error toast
app.showToast('Terjadi kesalahan!', 'error');

// Warning toast
app.showToast('Stok hampir habis!', 'warning');

// Info toast with custom title
app.showToast('Pesan anda', 'info', 'Custom Title');
```

### Loading Overlay

```javascript
// Show loading
app.showLoading('Menyimpan data...');

// Hide loading
app.hideLoading();
```

### Alert & Confirm

```javascript
// Simple alert
app.showAlert({
    type: 'success',
    title: 'Berhasil!',
    message: 'Data telah disimpan'
});

// Confirm dialog
const confirmed = await app.confirm('Hapus data ini?', 'Konfirmasi');
if (confirmed) {
    // User clicked "Ya"
}
```

### Navigation

```javascript
// Navigate to page
app.navigateTo('penjualan');

// Available pages: dashboard, transaksi, penjualan, 
// pembelian, stok, pelanggan, laporan, pengaturan
```

## 📱 Responsive Design

Aplikasi didesain responsive untuk berbagai ukuran layar:

| Breakpoint | Ukuran | Keterangan |
|------------|--------|------------|
| Mobile | < 640px | Sidebar collapsed, stack layout |
| Tablet | 640px - 1024px | Sidebar toggle, hybrid layout |
| Desktop | > 1024px | Sidebar visible, full layout |

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 👨‍💻 Author

**Toko Emas RAMA** - Puji Rahayu  
📍 Berdiri sejak 1979

---

<p align="center">
  Made with ❤️ and ☕
</p>

<p align="center">
  <a href="#-sistem-pembukuan-toko-emas-rama">⬆️ Back to Top</a>
</p>
