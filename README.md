# Backlink by DI Bungo - Portfolio Website

Portfolio website modern dengan efek glitch dan koleksi proyek website yang telah dikembangkan.

## Fitur Utama

- **Efek Glitch** pada header dengan animasi CSS
- **Portfolio Filter** untuk mengkategorikan proyek
- **Desain Responsif** untuk semua perangkat
- **Statistik Interaktif** dengan animasi
- **Kontak Langsung** via WhatsApp, Email, dan Website
- **UI/UX Modern** dengan gradient dan animasi halus

## Teknologi

- **HTML5** - Struktur halaman
- **CSS3** - Styling dengan CSS Variables
- **JavaScript** - Interaksi dan filter
- **Font Awesome** - Ikon
- **Google Fonts** - Tipografi

## Fitur Desain

- **Palet Warna Modern**: Biru navy (#1a365d) dan biru cerah (#2d74da)
- **Animasi**: Fade in, hover effects, scroll animations
- **Responsif**: Mobile-first design dengan breakpoints
- **Efek Visual**: Glitch effect, gradient backgrounds, box shadows

## Responsif Breakpoints

- **Desktop**: > 1100px
- **Tablet**: 768px - 1100px
- **Mobile**: < 576px

## Kustomisasi

### Ubah Data Portfolio
Edit array `portfolioData` di bagian JavaScript:
```javascript
const portfolioData = [
    {
        id: 1,
        title: "Judul Website",
        description: "Deskripsi website",
        category: "kategori",
        image: "url-gambar",
        websiteUrl: "url-website",
        technologies: ["Tech1", "Tech2"]
    },
    // Tambahkan lebih banyak item...
];
```

### Ubah Warna
Edit CSS variables di bagian :root:
```css
:root {
    --primary: #1a365d;    /* Warna utama */
    --secondary: #2d74da;  /* Warna sekunder */
    --accent: #e53e3e;     /* Warna aksen */
    /* ... */
}
```

### Update Informasi Kontak
Edit bagian footer di HTML:
```html
<a href="https://wa.me/nomor-anda" class="contact-method" target="_blank">
    <!-- ... -->
</a>
```

## Kategori Portfolio

Website dikategorikan menjadi:
- **E-Commerce** - Toko online
- **Blog & Berita** - Website konten
- **Website Bisnis** - Company profile
- **Web Application** - Aplikasi web

## Kontak

- **WhatsApp**: [+62 831-6159-3659](https://wa.me/6283161593659)
- **Email**: [dibungoinfo@gmail.com](mailto:dibungoinfo@gmail.com)
- **Website**: [dibungo.netlify.app](https://dibungo.netlify.app/)

## Lisensi

© 2026 Backlink by DI Bungo. All rights reserved.

---

**Catatan**: Website ini dirancang untuk showcase portfolio dan dapat disesuaikan sesuai kebutuhan. Semua kode dalam satu file HTML untuk kemudahan penggunaan.
