import { Lang, StatementKind } from '../types/course';

export const UI_STRINGS = {
  brandSubtitle: {
    id: 'Arsip Sarjana Pendidikan Matematika',
    en: 'Undergraduate Mathematics Education Archive',
  },
  navCourseOverview: {
    id: 'Silabus',
    en: 'Syllabus',
  },
  navVault: {
    id: 'Teorema & Glosarium',
    en: 'Theorem Vault',
  },
  navRoadmap: {
    id: 'Kurikulum S1',
    en: 'B.Ed. Roadmap',
  },
  heroScriptTag: {
    id: 'Program Studi S1 Pendidikan Matematika · Semester I',
    en: 'Department of Mathematics Education · Semester I',
  },
  heroTitle: {
    id: 'DASAR-DASAR MATEMATIKA',
    en: 'FOUNDATIONS OF MATHEMATICS',
  },
  heroMetaLine: {
    id: 'PM1101 — Logika, Teori Himpunan, Relasi, Fungsi & Pembuktian · Standar ITB, UI, UPI/UNY, MIT 6.042J & Stanford',
    en: 'PM1101 — Logic, Set Theory, Relations, Functions & Proof · ITB, UI, UPI/UNY, MIT 6.042J & Stanford Standard',
  },
  heroSubtitle: {
    id: 'Monograf kuliah dwibahasa berstandar universitas riset untuk mahasiswa S1 Pendidikan Matematika. Memadukan rigor aksiomatik logika, himpunan, pembuktian, dan kardinalitas (Velleman, Rosen, Hammack, MIT 6.042J) dengan Riset Pendidikan Matematika (Tall & Vinner, Teori APOS, Harel–Sowder, Freudenthal RME) agar calon pendidik menguasai struktur matematika sekaligus seni membimbing nalar peserta didik.',
    en: 'A bilingual research-university monograph crafted for Undergraduate Mathematics Education students. Uniting axiomatic rigor in logic, set theory, proof, and cardinality (Velleman, Rosen, Hammack, MIT 6.042J) with Mathematics Education Research (Tall & Vinner, APOS Theory, Harel–Sowder, Freudenthal RME) so future educators master both mathematical architecture and conceptual pedagogy.',
  },
  startReading: {
    id: 'Mulai Bagian I',
    en: 'Begin Section I',
  },
  continueReading: {
    id: 'Lanjutkan Kuliah',
    en: 'Continue Reading',
  },
  exploreVideos: {
    id: 'Kuliah Video (EN)',
    en: 'Video Archive',
  },
  sectionsCount: {
    id: 'Bagian Monograf',
    en: 'Monograph Sections',
  },
  theoremsCount: {
    id: 'Teorema, Bukti & MER',
    en: 'Theorems, Proofs & MER',
  },
  videosCount: {
    id: 'Kuliah Video Inggris',
    en: 'English Video Lectures',
  },
  problemsCount: {
    id: 'Soal & Kasus PCK',
    en: 'Problems & PCK Cases',
  },
  chiaroscuroKicker: {
    id: 'IKLIM INTELEKTUAL & DIDAKTIK MATEMATIKA',
    en: 'INTELLECTUAL & DIDACTICAL ARCHITECTURE',
  },
  chiaroscuroHeading: {
    id: 'Dua Pilar Pembentuk Pendidik Matematika Modern',
    en: 'Dual Pillars Shaping the Modern Mathematics Educator',
  },
  pillarsKicker: {
    id: 'TRILOGI KEILMUAN PENDIDIKAN MATEMATIKA',
    en: 'THREE PILLARS OF MATHEMATICS EDUCATION',
  },
  pillarsHeading: {
    id: 'Mata kuliah ini membangun fondasi penalaran deduktif, struktur himpunan, dan kecakapan didaktik mahasiswa semester pertama.',
    en: 'This course establishes deductive reasoning, set-theoretic architecture, and didactical insight for first-semester scholars.',
  },
  contentsKicker: {
    id: 'DAFTAR KAJIAN · PM1101 · 4 SKS · SEMESTER I',
    en: 'CONTENTS · PM1101 · 4 CREDITS · SEMESTER I',
  },
  contentsHeading: {
    id: 'Enam Bagian Terstruktur Menuju Kedewasaan Matematis',
    en: 'Six Structured Sections Toward Mathematical Maturity',
  },
  contentsDesc: {
    id: 'Karena cakupan Dasar-Dasar Matematika sangat luas, kuliah dipecah menjadi enam monograf berurutan — dari tabel kebenaran & kuantor hingga kardinalitas tak hingga Cantor — lengkap dengan bukti formal, analisis miskonsepsi (MER/PCK), laboratorium interaktif, dan 21 kuliah YouTube berbahasa Inggris.',
    en: 'Because Foundations of Mathematics spans vast conceptual territory, the syllabus is organized into six cohesive monographs — from truth tables & quantifiers to Cantor’s infinite cardinalities — complete with formal proofs, MER/PCK misconception diagnostics, interactive laboratories, and 21 English YouTube lectures.',
  },
  timelineKicker: {
    id: 'PETA PERKULIAHAN 16 MINGGU · SEMESTER I',
    en: '16-WEEK COURSE CURRICULUM · SEMESTER I',
  },
  timelineHeading: {
    id: 'Jadwal & Silabus Mingguan',
    en: 'Course Curriculum',
  },
  timelineFirstHalf: {
    id: 'Paruh Pertama · Minggu 1–8 (Menuju UTS)',
    en: 'First Half · Weeks 1–8 (Toward Midterm)',
  },
  timelineSecondHalf: {
    id: 'Paruh Kedua · Minggu 9–16 (Menuju UAS)',
    en: 'Second Half · Weeks 9–16 (Toward Final Exam)',
  },
  assessmentHeading: {
    id: 'Komponen Evaluasi Akademik',
    en: 'Academic Evaluation Framework',
  },
  materialsKicker: {
    id: 'PUSTAKA KANONIK & RUJUKAN INTERNASIONAL',
    en: 'CANONICAL TEXTBOOKS & INTERNATIONAL BENCHMARKS',
  },
  materialsHeading: {
    id: 'Pustaka & Referensi Utama',
    en: 'Required Materials',
  },
  readingTime: {
    id: 'menit baca',
    en: 'min read',
  },
  completedLabel: {
    id: 'Selesai',
    en: 'Completed',
  },
  markCompleted: {
    id: 'Tandai Bagian Selesai',
    en: 'Mark Section Complete',
  },
  markedCompleted: {
    id: 'Bagian Telah Selesai',
    en: 'Section Completed',
  },
  progressLabel: {
    id: 'Progres Kuliah',
    en: 'Course Progress',
  },
  tabAll: {
    id: 'Monograf Penuh',
    en: 'Full Monograph',
  },
  tabTheory: {
    id: 'Teorema, Bukti & MER',
    en: 'Theorems, Proofs & MER',
  },
  tabExamples: {
    id: 'Contoh Pembuktian',
    en: 'Worked Proofs',
  },
  tabLab: {
    id: 'Lab Matematika Interaktif',
    en: 'Interactive Math Lab',
  },
  tabVideos: {
    id: 'Kuliah Video (EN)',
    en: 'Video Lectures (EN)',
  },
  tabProblems: {
    id: 'Problem Set',
    en: 'Problem Set',
  },
  objectivesTitle: {
    id: 'Capaian Pembelajaran Mata Kuliah (CPMK / Learning Outcomes)',
    en: 'Course Learning Outcomes',
  },
  textbookAlignment: {
    id: 'Pemetaan Pustaka',
    en: 'Textbook Alignment',
  },
  showProof: {
    id: 'Tampilkan Bukti Matematis Lengkap',
    en: 'Reveal Complete Formal Proof',
  },
  hideProof: {
    id: 'Sembunyikan Bukti',
    en: 'Collapse Proof',
  },
  intuitionLabel: {
    id: 'Intuisi Matematis & Makna Struktural',
    en: 'Mathematical Intuition & Structural Insight',
  },
  pedagogyTipLabel: {
    id: 'Catatan Didaktik Calon Guru (MER / PCK)',
    en: 'Mathematics Educator Note (MER / PCK)',
  },
  proofLabel: {
    id: 'Pembuktian Formal',
    en: 'Formal Proof',
  },
  strategyLabel: {
    id: 'Arsitektur Strategi Bukti (Heuristik Pólya)',
    en: 'Proof Strategy Architecture (Pólya Heuristic)',
  },
  takeawayLabel: {
    id: 'Refleksi Matematis & Pedagogis',
    en: 'Mathematical & Pedagogical Takeaway',
  },
  showHint: {
    id: 'Petunjuk (Hint)',
    en: 'Show Hint',
  },
  hideHint: {
    id: 'Tutup Petunjuk',
    en: 'Hide Hint',
  },
  showSolution: {
    id: 'Bukti / Solusi Lengkap',
    en: 'Full Proof / Solution',
  },
  hideSolution: {
    id: 'Tutup Solusi',
    en: 'Hide Solution',
  },
  watchOnYoutube: {
    id: 'Buka di YouTube',
    en: 'Watch on YouTube',
  },
  loadVideoPlayer: {
    id: 'Putar Video Kuliah',
    en: 'Play Embedded Lecture',
  },
  englishAudioBadge: {
    id: 'Audio Inggris · Subtitel CC Tersedia',
    en: 'English Lecture · Captions Available',
  },
  keyTakeaways: {
    id: 'Fokus Analitik & Didaktik Kuliah Ini',
    en: 'Key Analytical & Didactical Focus',
  },
  prevSection: {
    id: 'Bagian Sebelumnya',
    en: 'Previous Section',
  },
  nextSection: {
    id: 'Bagian Berikutnya',
    en: 'Next Section',
  },
  backToSyllabus: {
    id: 'Kembali ke Silabus',
    en: 'Back to Syllabus',
  },
  bookmark: {
    id: 'Simpan Butir',
    en: 'Bookmark',
  },
  bookmarked: {
    id: 'Tersimpan',
    en: 'Saved',
  },
  searchPlaceholder: {
    id: 'Cari aksioma, teorema, miskonsepsi, atau istilah bilingual (mis. Cantor, APOS, De Morgan, induksi)...',
    en: 'Search axioms, theorems, misconceptions, or bilingual terms (e.g. Cantor, APOS, De Morgan, induction)...',
  },
  allSections: {
    id: 'Semua Bagian',
    en: 'All Sections',
  },
  savedOnly: {
    id: 'Tersimpan Saja',
    en: 'Saved Only',
  },
  vaultTheoremsTab: {
    id: 'Aksioma, Teorema & MER',
    en: 'Axioms, Theorems & MER',
  },
  vaultGlossaryTab: {
    id: 'Glosarium Bilingual (ID ↔ EN)',
    en: 'Bilingual Glossary (EN ↔ ID)',
  },
  jumpToSection: {
    id: 'Buka di Materi',
    en: 'Jump to Section',
  },
  roadmapTitle: {
    id: 'Peta Kurikulum S1 Pendidikan Matematika',
    en: 'Undergraduate Mathematics Education Roadmap',
  },
  roadmapSubtitle: {
    id: 'Arsitektur kurikulum 4 semester pertama yang memadukan kedalaman Matematika FMIPA (ITB / UI / MIT Course 18 / Cambridge IA) dengan kompetensi didaktik berbasis riset (UPI / UNY / Freudenthal Institute Utrecht). Saat ini PM1101 Dasar-Dasar Matematika tersedia penuh.',
    en: 'A four-semester curriculum architecture uniting rigorous university mathematics (ITB / UI / MIT Course 18 / Cambridge IA) with research-grounded mathematics pedagogy (UPI / UNY / Freudenthal Institute Utrecht). PM1101 Foundations of Mathematics is currently live in full.',
  },
  statusLive: {
    id: 'Tersedia Penuh',
    en: 'Live Now',
  },
  statusPlanned: {
    id: 'Tahap Berikutnya',
    en: 'Upcoming',
  },
  noResults: {
    id: 'Tidak ada entri yang cocok dengan kata kunci pencarian.',
    en: 'No entries match your search filter.',
  },
  solvedLabel: {
    id: 'Tandai Terpecahkan',
    en: 'Mark Solved',
  },
  solvedDone: {
    id: 'Terpecahkan',
    en: 'Solved',
  },
  videoSectionLead: {
    id: 'Lampiran 21 video kuliah berbahasa Inggris pilihan dari MIT OpenCourseWare 6.042J (Prof. Tom Leighton & Dr. Marten van Dijk), Dr. Trefor Bazett (Univ. of Victoria), Dr. Will Wood (Oxford/Bristol), TrevTutor, Veritasium, Numberphile, dan Up and Atom untuk memperkuat pemahaman formal sekaligus sensitivitas terhadap paradoks dan miskonsepsi.',
    en: 'Curated archive of 21 verified English-language lectures from MIT OpenCourseWare 6.042J (Prof. Tom Leighton & Dr. Marten van Dijk), Dr. Trefor Bazett (Univ. of Victoria), Dr. Will Wood (Oxford/Bristol), TrevTutor, Veritasium, Numberphile, and Up and Atom — bridging axiomatic rigor with foundational paradoxes.',
  },
  problemSectionLead: {
    id: 'Kumpulan soal pembuktian bertingkat bergaya UTS/UAS Dasar-Dasar Matematika ITB, UI, UPI/UNY, Velleman (How to Prove It), dan MIT 6.042J, disertai studi kasus diagnostik MER/PCK untuk calon guru matematika. Susun draf bukti Anda secara mandiri sebelum membuka petunjuk atau solusi.',
    en: 'Graded proof exercises modeled after ITB, UI, UPI/UNY, Velleman (How to Prove It), and MIT 6.042J examinations, paired with MER/PCK diagnostic cases for pre-service teachers. Draft your proof independently before revealing hints or complete solutions.',
  },
  examplesSectionLead: {
    id: 'Demonstrasi pembuktian formal langkah demi langkah dengan kerangka heuristik Pólya serta catatan antisipasi kesulitan konseptual mahasiswa dan siswa.',
    en: 'Step-by-step formal proof demonstrations framed through Pólya’s heuristics alongside classroom insights into student conceptual obstacles.',
  },
  onThisPage: {
    id: 'Daftar Bagian',
    en: 'Course Sections',
  },
  courseCodeBadge: {
    id: 'PM1101 · 4 SKS · SMT I',
    en: 'PM1101 · 4 CREDITS · SEM I',
  },
} as const;

export const STATEMENT_LABELS: Record<StatementKind, Record<Lang, string>> = {
  axiom: { id: 'Aksioma / Prinsip', en: 'Axiom / Principle' },
  definition: { id: 'Definisi Formal', en: 'Formal Definition' },
  theorem: { id: 'Teorema', en: 'Theorem' },
  lemma: { id: 'Lema & Akibat', en: 'Lemma & Corollary' },
  principle: { id: 'Prinsip Pembuktian', en: 'Proof Principle' },
  pedagogy: { id: 'Kerangka MER / PCK', en: 'MER / PCK Framework' },
  misconception: { id: 'Diagnosis Miskonsepsi', en: 'Misconception Alert' },
};

export function t(obj: { id: string; en: string }, lang: Lang): string {
  return obj[lang];
}
