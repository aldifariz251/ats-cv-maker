# ATS CV Maker

Aplikasi web pembuat CV ramah ATS (*Applicant Tracking System*) berbasis **Next.js (App Router)**, **TypeScript**, dan **Tailwind CSS**. Dirancang agar cepat, ringan, dan sepenuhnya berjalan di sisi klien (*client-side*) dengan pratinjau langsung lembar A4.

## ✨ Fitur Utama

- **Kustomisasi Section Dinamis:**
  - Ganti nama *section* sesuka hati (mis. *Profil & Kontak*, *Pengalaman*, *Proyek Portofolio*, *Pendidikan*, *Keahlian*).
  - Urutkan ulang *section* dan *item* di dalamnya menggunakan tombol naik/turun (`↑`/`↓`).
  - Tambah *section* kustom baru (mis. *Sertifikasi*, *Organisasi*, *Publikasi*) dan hapus bila tidak diperlukan.
- **Split-Pane Editor & Live Preview A4:**
  - Panel editor dan pratinjau A4 dengan *scroll* terpisah serta lebar panel yang dapat digeser (*resizable divider*).
  - Fitur *zoom* (`−`, `+`, `Fit`, serta `Ctrl + Scroll`) pada pratinjau A4.
  - **Click-to-Jump:** Klik elemen pada pratinjau A4 (dilengkapi sorotan kotak biru saat *hover*) untuk langsung melompat ke kolom editor terkait.
- **Kustomisasi Tipografi & Margin:**
  - Pilihan font ATS (*Arial*, *Georgia*, *Times New Roman*, *Sans Modern*), ukuran font (`9.5pt`–`10.5pt`), dan margin halaman (`Narrow`, `Normal`, `Wide`).
- **Dua Opsi Ekspor PDF:**
  - **Cetak PDF (`window.print()`):** Menggunakan `@media print` bersih dengan *spacer* tabel untuk menjaga konsistensi margin atas-bawah di halaman 2+ tanpa URL/judul halaman bawaan browser.
  - **Download PDF (`html2pdf.js`):** Mengunduh langsung berkas `.pdf` dengan penamaan otomatis (`CV_ATS_Nama Lengkap_Tanggal.pdf`).
- **Penyimpanan Lokal & Backup JSON:**
  - *Auto-save* otomatis ke `localStorage` browser.
  - Fitur **Export JSON** dan **Import JSON** (dilengkapi normalisasi otomatis untuk kompatibilitas struktur data lama).
- **Responsif:**
  - Dilengkapi *tab switcher* khusus (`Editor CV` / `Pratinjau A4`) pada layar kecil/mobile (`≤ 960px`).

## 🛠️ Teknologi yang Digunakan

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [html2pdf.js](https://ekoopmans.github.io/html2pdf.js/)

## 📁 Struktur Proyek

```text
src/
├── app/
│   ├── globals.css          # Gaya lembar A4, hover click-to-jump, scrollbar, & @media print
│   ├── layout.tsx           # Konfigurasi metadata & font Geist
│   └── page.tsx             # Workspace utama, state management, localStorage, & split-pane
├── components/
│   ├── A4Sheet.tsx          # Renderer dokumen A4 dinamis dengan spacer tabel cetak
│   ├── CvEditorPanel.tsx    # Editor akordion dinamis, tambah/hapus/urutkan section
│   ├── CvPreviewPanel.tsx   # Panel pratinjau A4 dengan kontrol zoom
│   └── CvToolbar.tsx        # Toolbar template, tipografi, margin, JSON, Cetak & Download PDF
├── data/
│   └── cvPresets.ts         # Template umum & helper normalisasi data (normalizeCvData)
├── types/
│   └── cv.ts                # Definisi tipe TypeScript untuk CvData, CvSection, dll.
└── utils/
    ├── filename.ts          # Pembentuk nama file PDF/JSON otomatis
    └── pdfExport.ts         # Logika ekspor html2pdf.js (termasuk sanitasi warna lab())
```

## 🚀 Menjalankan Secara Lokal

1. **Clone repositori ini:**
   ```bash
   git clone <url-repositori-anda>
   cd <nama-folder-proyek>
   ```

2. **Install dependensi:**
   ```bash
   npm install
   ```

3. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```

4. Buka `http://localhost:3000` di browser Anda.

## 📝 Catatan Ekspor PDF

- **Cetak PDF (Browser):** Direkomendasikan jika Anda menginginkan teks 100% vektor yang mudah dibaca oleh sistem ATS. Pastikan opsi *Headers and footers* dimatikan pada dialog cetak browser jika masih muncul.
- **Download PDF (`html2pdf.js`):** Direkomendasikan untuk unduhan cepat dengan nama file otomatis. Karena menggunakan *rasterization* `html2canvas`, posisi garis atau jarak baris bisa sedikit berbeda dibanding hasil cetak browser.

## 📄 Lisensi

Bebas digunakan dan dimodifikasi untuk kebutuhan pribadi maupun portofolio.