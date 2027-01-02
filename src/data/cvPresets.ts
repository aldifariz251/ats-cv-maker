import { CvData, CvSection, PresetKey } from "@/types/cv";

export const DEFAULT_SECTIONS: CvSection[] = [
  { id: "sec-profile", type: "profile", title: "Profil & Kontak" },
  { id: "sec-exp", type: "experience", title: "Pengalaman Kerja & Magang" },
  { id: "sec-proj", type: "projects", title: "Proyek Portofolio" },
  { id: "sec-edu", type: "education", title: "Pendidikan" },
  { id: "sec-skills", type: "skills", title: "Keahlian Teknis" },
];

export const CV_PRESETS: Record<PresetKey, CvData> = {
  webdev: {
    name: "NAMA LENGKAP",
    phone: "081234567890",
    email: "email.anda@contoh.com",
    location: "Kota, Provinsi",
    linkedin: "linkedin.com/in/username",
    github: "github.com/username",
    summary:
      "Lulusan baru / Mahasiswa tingkat akhir Ilmu Komputer dengan minat pada pengembangan aplikasi web full-stack. Terbiasa membangun antarmuka responsif dan REST API menggunakan JavaScript/TypeScript, React, Next.js, Node.js, dan basis data relasional. Mampu bekerja secara mandiri maupun kolaboratif menggunakan alur kerja Git.",
    sections: [
      { id: "sec-profile", type: "profile", title: "Profil & Kontak" },
      { id: "sec-exp", type: "experience", title: "Pengalaman Kerja & Magang" },
      { id: "sec-proj", type: "projects", title: "Proyek Portofolio" },
      { id: "sec-edu", type: "education", title: "Pendidikan" },
      { id: "sec-skills", type: "skills", title: "Keahlian Teknis" },
    ],
    experiences: [
      {
        company: "Nama Perusahaan",
        role: "Software Developer Intern",
        location: "Jakarta, Indonesia (Hybrid)",
        period: "Jan 2026 - Jun 2026",
        bullets: [
          "Mengembangkan dan memelihara fitur antarmuka web responsif menggunakan React, Next.js, dan TypeScript sesuai spesifikasi desain.",
          "Merancang dan mengintegrasikan endpoint REST API untuk operasi CRUD serta validasi data pada sisi server.",
          "Berkolaborasi dengan tim produk dan QA dalam proses code review, debugging, dan pengujian fungsional sebelum rilis.",
        ],
      },
    ],
    projects: [
      {
        title: "Aplikasi Manajemen Tugas - Next.js, TypeScript, dan PostgreSQL",
        period: "Des 2026",
        bullets: [
          "Membangun aplikasi pelacak tugas dengan fitur autentikasi pengguna, filter status, dan pembaruan prioritas secara real-time.",
          "Mengoptimalkan performa query basis data dan melakukan deployment aplikasi ke platform cloud.",
        ],
      },
      {
        title: "Website Profil Bisnis - React dan Tailwind CSS",
        period: "Okt 2026",
        bullets: [
          "Merancang landing page responsif dengan fokus pada aksesibilitas, kecepatan muat halaman, dan SEO dasar.",
          "Mengintegrasikan formulir kontak dan tautan navigasi lokasi untuk memudahkan pengunjung.",
        ],
      },
    ],
    education: [
      {
        institution: "Nama Universitas",
        degree: "S1 Teknik Informatika, IPK 3.50/4.00",
        location: "Kota, Indonesia",
        period: "Agu 2022 - Saat ini",
      },
      {
        institution: "Nama SMA / SMK",
        degree: "Jurusan IPA / Rekayasa Perangkat Lunak",
        location: "Kota, Indonesia",
        period: "Jul 2019 - Mei 2022",
      },
    ],
    skills: [
      {
        category: "Bahasa Pemrograman & Frameworks",
        items:
          "JavaScript, TypeScript, Python, HTML, CSS, React, Next.js, Node.js, Express.js, Tailwind CSS",
      },
      {
        category: "Basis Data & Perangkat (Tools)",
        items: "PostgreSQL, MySQL, SQLite, Git, GitHub, Postman, Vercel",
      },
    ],
    customEntries: {},
  },

  data: {
    name: "NAMA LENGKAP",
    phone: "081234567890",
    email: "email.anda@contoh.com",
    location: "Kota, Provinsi",
    linkedin: "linkedin.com/in/username",
    github: "github.com/username",
    summary:
      "Lulusan baru / Mahasiswa tingkat akhir Statistika atau Matematika dengan fokus pada pengolahan data, visualisasi, dan pemodelan analitis. Terbiasa menggunakan Python, SQL, dan spreadsheet untuk membersihkan data, menemukan pola bisnis, serta menyusun laporan yang mudah dipahami.",
    sections: [
      { id: "sec-profile", type: "profile", title: "Profil & Kontak" },
      { id: "sec-exp", type: "experience", title: "Pengalaman Relevan" },
      { id: "sec-proj", type: "projects", title: "Proyek Portofolio" },
      { id: "sec-edu", type: "education", title: "Pendidikan" },
      { id: "sec-skills", type: "skills", title: "Keahlian" },
    ],
    experiences: [
      {
        company: "Nama Perusahaan",
        role: "Data Analyst Intern",
        location: "Jakarta, Indonesia (Remote)",
        period: "Jan 2026 - Jun 2026",
        bullets: [
          "Membersihkan, menggabungkan, dan menganalisis dataset operasional menggunakan Python dan SQL untuk mendukung evaluasi mingguan.",
          "Menyusun dashboard interaktif yang memantau metrik kinerja utama (KPI) dan menyajikan temuan kepada tim terkait.",
          "Mengotomatisasi rekapitulasi laporan rutin di spreadsheet sehingga menghemat waktu pengolahan data manual.",
        ],
      },
    ],
    projects: [
      {
        title: "Analisis Segmentasi Pelanggan - Python dan SQL",
        period: "Des 2026",
        bullets: [
          "Melakukan Exploratory Data Analysis (EDA) pada data transaksi untuk mengidentifikasi pola pembelian dan retensi pelanggan.",
          "Mengelompokkan pelanggan menggunakan metode clustering guna membantu perumusan strategi promosi yang lebih terarah.",
        ],
      },
    ],
    education: [
      {
        institution: "Nama Universitas",
        degree: "S1 Statistika / Matematika, IPK 3.50/4.00",
        location: "Kota, Indonesia",
        period: "Agu 2022 - Saat ini",
      },
    ],
    skills: [
      {
        category: "Hard Skills",
        items:
          "Python, SQL, Microsoft Excel, Google Sheets, Looker Studio, Exploratory Data Analysis (EDA), Visualisasi Data",
      },
      {
        category: "Soft Skills",
        items:
          "Pemikiran Analitis, Pemecahan Masalah, Komunikasi Data, Perhatian terhadap Detail",
      },
    ],
    customEntries: {},
  },
};

export function cloneCvData(data: CvData): CvData {
  return JSON.parse(JSON.stringify(data)) as CvData;
}

/**
 * Normalisasi data dari localStorage atau import JSON lama
 * agar tetap kompatibel dengan struktur sections dinamis.
 */
export function normalizeCvData(
  raw: Record<string, unknown>,
  fallback: CvData
): CvData {
  const base = cloneCvData(fallback);

  let sections: CvSection[] = base.sections;
  if (Array.isArray(raw.sections) && raw.sections.length > 0) {
    sections = raw.sections as CvSection[];
  } else {
    sections = base.sections.map((sec) => {
      if (sec.type === "experience" && typeof raw.experienceTitle === "string") {
        return { ...sec, title: raw.experienceTitle };
      }
      if (sec.type === "projects" && typeof raw.projectsTitle === "string") {
        return { ...sec, title: raw.projectsTitle };
      }
      if (sec.type === "skills" && typeof raw.skillsTitle === "string") {
        return { ...sec, title: raw.skillsTitle };
      }
      return sec;
    });
  }

  return {
    name: typeof raw.name === "string" ? raw.name : base.name,
    phone: typeof raw.phone === "string" ? raw.phone : base.phone,
    email: typeof raw.email === "string" ? raw.email : base.email,
    location: typeof raw.location === "string" ? raw.location : base.location,
    linkedin: typeof raw.linkedin === "string" ? raw.linkedin : base.linkedin,
    github: typeof raw.github === "string" ? raw.github : base.github,
    summary: typeof raw.summary === "string" ? raw.summary : base.summary,
    sections,
    experiences: Array.isArray(raw.experiences)
      ? (raw.experiences as CvData["experiences"])
      : base.experiences,
    projects: Array.isArray(raw.projects)
      ? (raw.projects as CvData["projects"])
      : base.projects,
    education: Array.isArray(raw.education)
      ? (raw.education as CvData["education"])
      : base.education,
    skills: Array.isArray(raw.skills)
      ? (raw.skills as CvData["skills"])
      : base.skills,
    customEntries:
      raw.customEntries && typeof raw.customEntries === "object"
        ? (raw.customEntries as CvData["customEntries"])
        : {},
  };
}