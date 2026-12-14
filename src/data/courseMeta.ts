import { CourseSection, CurriculumWeek, GlossaryEntry, RoadmapCourse } from '../types/course';
import { section01 } from './sections/section01';
import { section02 } from './sections/section02';
import { section03 } from './sections/section03';
import { section04 } from './sections/section04';
import { section05 } from './sections/section05';
import { section06 } from './sections/section06';

const R = String.raw;

export const MATH_FOUNDATIONS_SECTIONS: CourseSection[] = [
  section01,
  section02,
  section03,
  section04,
  section05,
  section06,
];

export const CHIAROSCURO_SPLIT = {
  darkSide: [
    {
      title: {
        id: 'Keketatan Deduktif & Aksiomatika',
        en: 'Deductive Rigor & Axiomatic Architecture',
      },
      desc: {
        id: 'Membangun struktur logika predikat, ZFC, pembuktian formal, induksi kuat, dan himpunan kuosien setara standar ITB FMIPA, UI, MIT 6.042J, dan Cambridge IA.',
        en: 'Building predicate logic, ZFC separation, formal proof, strong induction, and quotient constructions at ITB FMIPA, UI, MIT 6.042J, and Cambridge IA rigor.',
      },
    },
    {
      title: {
        id: 'Jembatan Menuju Analisis & Aljabar',
        en: 'Gateway to Real Analysis & Abstract Algebra',
      },
      desc: {
        id: 'Menyiapkan kematangan matematis sebelum mahasiswa menghadapi ε–δ Analisis Real, konstruksi grup/ring, hingga kardinalitas transfinit Cantor.',
        en: 'Forging mathematical maturity before students encounter ε–δ Real Analysis, quotient groups/rings, and Cantor’s transfinite cardinalities.',
      },
    },
  ],
  lightSide: [
    {
      title: {
        id: 'Riset Pendidikan Matematika (MER / PCK)',
        en: 'Mathematics Education Research (MER / PCK)',
      },
      desc: {
        id: 'Menyematkan kerangka Tall & Vinner (Concept Image vs. Definition), Teori APOS Dubinsky, Taksonomi Bukti Harel–Sowder, dan Realistic Mathematics Education (Freudenthal).',
        en: 'Weaving Tall & Vinner (Concept Image vs. Definition), Dubinsky’s APOS Theory, Harel–Sowder Proof Schemes, and Freudenthal’s Realistic Mathematics Education.',
      },
    },
    {
      title: {
        id: 'Diagnosis Miskonsepsi & Eksperimen Interaktif',
        en: 'Misconception Diagnostics & Interactive Labs',
      },
      desc: {
        id: 'Menguji langsung bias kognitif Wason Selection Task, batas visual Diagram Venn, paradoks kuda Pólya, dan Hotel Hilbert untuk mencetak pendidik yang tajam secara konseptual.',
        en: 'Probing the Wason Selection Task, Venn diagram limits, Pólya’s horse paradox, and Hilbert’s Hotel to cultivate conceptually fearless educators.',
      },
    },
  ],
};

export const COURSE_PILLARS = [
  {
    num: '01',
    image: '/art/pillar-rigor.jpg',
    title: {
      id: 'Rigor Logika & Seni Pembuktian',
      en: 'Logical Rigor & Art of Proof',
    },
    desc: {
      id: 'Menguasai sintaksis kuantor bersarang, pembuktian langsung, kontraposisi, kontradiksi, dan induksi kuat mengikuti standar Velleman, Rosen, dan MIT 6.042J.',
      en: 'Mastering nested quantifiers, direct proof, contraposition, contradiction, and strong induction aligned with Velleman, Rosen, and MIT 6.042J.',
    },
  },
  {
    num: '02',
    image: '/art/pillar-modeling.jpg',
    title: {
      id: 'Struktur Himpunan, Relasi & Tak Hingga',
      en: 'Sets, Relations & Infinite Structure',
    },
    desc: {
      id: 'Menyingkap fondasi bilangan melalui kelas ekuivalensi, poset & Diagram Hasse, bijeksi, hingga revolusi kardinalitas tak hingga Georg Cantor.',
      en: 'Uncovering number foundations through equivalence classes, posets & Hasse diagrams, bijections, and Georg Cantor’s revolution of infinite cardinality.',
    },
  },
  {
    num: '03',
    image: '/art/pillar-pedagogy.jpg',
    title: {
      id: 'Didaktik & Pedagogical Content Knowledge',
      en: 'Didactics & Pedagogical Content Knowledge',
    },
    desc: {
      id: 'Kekhasan S1 Pendidikan Matematika: menghubungkan matematika universitas dengan matematika sekolah (Felix Klein) serta mengatasi hambatan belajar siswa berbasis riset MER.',
      en: 'The hallmark of Mathematics Education: bridging university structures to school math (Felix Klein) and overcoming epistemological obstacles via MER.',
    },
  },
];

export const SIXTEEN_WEEK_CURRICULUM: CurriculumWeek[] = [
  {
    week: 1,
    sectionId: section01.id,
    topic: {
      id: 'Logika Proposisional, Tabel Kebenaran & Ekuivalensi De Morgan',
      en: 'Propositional Logic, Truth Tables & De Morgan Equivalences',
    },
  },
  {
    week: 2,
    sectionId: section01.id,
    topic: {
      id: 'Kuantor Bersarang, Inferensi Valid & Eksperimen Seleksi Wason',
      en: 'Nested Quantifiers, Deductive Inference & Wason Selection Task',
    },
  },
  {
    week: 3,
    sectionId: section02.id,
    topic: {
      id: 'Aksioma Ekstensionalitas, Element-Chasing & Himpunan Kuasa P(A)',
      en: 'Axiom of Extensionality, Element-Chasing & Power Sets P(A)',
    },
  },
  {
    week: 4,
    sectionId: section02.id,
    topic: {
      id: 'Keluarga Himpunan Berindeks, Paradoks Russell & ZFC Separation',
      en: 'Arbitrary Indexed Families, Russell’s Paradox & ZFC Separation',
    },
  },
  {
    week: 5,
    sectionId: section03.id,
    topic: {
      id: 'Bukti Langsung, Kontraposisi & Pembagian Kasus Paritas/Modulo',
      en: 'Direct Proof, Contraposition & Parity/Modular Case Exhaustion',
    },
  },
  {
    week: 6,
    sectionId: section03.id,
    topic: {
      id: 'Bukti Kontradiksi (√2, Prima Euclid) & Eksistensi Non-Konstruktif',
      en: 'Proof by Contradiction (√2, Euclid Primes) & Non-Constructive Existence',
    },
  },
  {
    week: 7,
    sectionId: section03.id,
    topic: {
      id: 'Taksonomi Skema Bukti Harel–Sowder & Analisis Bukti Palsu (PCK)',
      en: 'Harel–Sowder Proof Schemes & Bogus-Proof Diagnostics (PCK)',
    },
  },
  {
    week: 8,
    sectionId: section03.id,
    milestone: 'midterm',
    topic: {
      id: 'Ujian Tengah Semester (UTS) — Bagian I s.d. III',
      en: 'Midterm Examination — Sections I through III',
    },
  },
  {
    week: 9,
    sectionId: section04.id,
    topic: {
      id: 'Induksi Matematis Biasa, Penguatan Hipotesis & Paradoks Kuda Pólya',
      en: 'Weak Induction, Induction Loading & Pólya’s Horse Paradox',
    },
  },
  {
    week: 10,
    sectionId: section04.id,
    topic: {
      id: 'Induksi Kuat, Prinsip Terurut Baik (WOP) & Faktorisasi Prima',
      en: 'Strong Induction, Well-Ordering Principle (WOP) & Prime Factorization',
    },
  },
  {
    week: 11,
    sectionId: section05.id,
    topic: {
      id: 'Produk Kartesius & Sifat Relasi (Refleksif, Simetris, Antisimetris, Transitif)',
      en: 'Cartesian Products & Relation Properties (Refl, Sym, Antisym, Trans)',
    },
  },
  {
    week: 12,
    sectionId: section05.id,
    topic: {
      id: 'Relasi Ekuivalensi, Partisi, Kuosien Z/nZ & Konstruksi Pecahan Q',
      en: 'Equivalence Relations, Partitions, Z/nZ & Quotient Construction of Q',
    },
  },
  {
    week: 13,
    sectionId: section05.id,
    topic: {
      id: 'Urutan Parsial (Poset), Diagram Hasse, Rantai & Penjadwalan (MIT 6.042J)',
      en: 'Partial Orders (Posets), Hasse Diagrams, Chains & Scheduling (MIT)',
    },
  },
  {
    week: 14,
    sectionId: section06.id,
    topic: {
      id: 'Fungsi Injektif, Surjektif, Bijektif, Komposisi, Invers & Peta/Prapeta',
      en: 'Injective, Surjective, Bijective Maps, Composition, Inverses & Preimages',
    },
  },
  {
    week: 15,
    sectionId: section06.id,
    topic: {
      id: 'Teori APOS, Tall–Vinner, Hotel Hilbert & Teorema Diagonal Cantor',
      en: 'APOS Theory, Tall–Vinner, Hilbert’s Hotel & Cantor Diagonalization',
    },
  },
  {
    week: 16,
    sectionId: section06.id,
    milestone: 'final',
    topic: {
      id: 'Ujian Akhir Semester (UAS) — Pembuktian Kumulatif & Kasus MER/PCK',
      en: 'Final Examination — Cumulative Proofs & MER/PCK Diagnostics',
    },
  },
];

export const EVALUATION_COMPONENTS = [
  {
    kicker: { id: 'PORTOFOLIO BUKTI & TUGAS', en: 'PROOF PORTFOLIOS & LABS' },
    title: { id: 'Problem Set & Eksplorasi', en: 'Proof Sets & Inquiries' },
    percent: '40%',
    items: [
      {
        pct: '20%',
        title: { id: 'Problem Set Pembuktian Mingguan', en: 'Weekly Formal Proof Sets' },
        desc: {
          id: 'Latihan pembuktian bertulis tangan/LaTeX bergaya Velleman, ITB/UI, dan MIT 6.042J.',
          en: 'Written formal proof portfolios modeled on Velleman, ITB/UI, and MIT 6.042J.',
        },
      },
      {
        pct: '10%',
        title: { id: 'Laporan Eksplorasi Lab Interaktif', en: 'Interactive Lab Analysis Logs' },
        desc: {
          id: 'Analisis eksperimen Wason, aljabar himpunan, dan pemetaan kardinalitas.',
          en: 'Analytical write-ups on Wason reasoning, set algebras, and cardinality labs.',
        },
      },
      {
        pct: '10%',
        title: { id: 'Proyek Desain Tugas Didaktik (RME)', en: 'Didactical Task Design (RME)' },
        desc: {
          id: 'Merancang lembar aktivitas penemuan terbimbing untuk mengatasi miskonsepsi logika/fungsi.',
          en: 'Designing guided-reinvention classroom tasks targeting logic or function misconceptions.',
        },
      },
    ],
  },
  {
    kicker: { id: 'UJIAN TERTULIS', en: 'WRITTEN EXAMINATIONS' },
    title: { id: 'Ujian Tengah & Akhir', en: 'Examinations' },
    percent: '45%',
    items: [
      {
        pct: '20%',
        title: { id: 'Ujian Tengah Semester (Minggu 8)', en: 'Midterm Exam (Week 8)' },
        desc: {
          id: 'Mencakup Bagian I–III: Logika Predikat, Teori Himpunan & Arsitektur Pembuktian.',
          en: 'Covers Sections I–III: Predicate Logic, Set Theory & Proof Architectures.',
        },
      },
      {
        pct: '25%',
        title: { id: 'Ujian Akhir Semester (Minggu 16)', en: 'Final Exam (Week 16)' },
        desc: {
          id: 'Kumulatif dengan bobot utama Bagian IV–VI: Induksi, Relasi, Fungsi & Kardinalitas Cantor.',
          en: 'Cumulative emphasizing Sections IV–VI: Induction, Relations, Functions & Cardinality.',
        },
      },
    ],
  },
  {
    kicker: { id: 'EVALUASI PEDAGOGIS', en: 'PEDAGOGICAL EVALUATION' },
    title: { id: 'Seminar & Micro-Teaching', en: 'Seminar & Micro-Teaching' },
    percent: '15%',
    items: [
      {
        pct: '8%',
        title: { id: 'Presentasi Papan Tulis (Board Proofs)', en: 'Chalkboard Proof Presentations' },
        desc: {
          id: 'Memaparkan bukti formal secara lisan sekaligus menjawab pertanyaan kritis sejawat.',
          en: 'Presenting formal proofs orally while defending logical steps under peer questioning.',
        },
      },
      {
        pct: '7%',
        title: { id: 'Refleksi Kasus Miskonsepsi MER', en: 'MER Misconception Case Reflections' },
        desc: {
          id: 'Mendiagnosis skema bukti siswa (Harel–Sowder) dan tahap APOS dari sampel jawaban nyata.',
          en: 'Diagnosing student proof schemes (Harel–Sowder) and APOS levels from authentic work.',
        },
      },
    ],
  },
];

export const CANONICAL_TEXTBOOKS = [
  {
    role: { id: 'Teks Utama Pembuktian (MIT / Stanford)', en: 'Primary Proof Text (MIT / Stanford)' },
    title: 'How to Prove It: A Structured Approach (3rd Ed.)',
    author: 'Daniel J. Velleman · Cambridge University Press',
  },
  {
    role: { id: 'Teks Utama Terbuka & Latihan', en: 'Open-Access Canonical Proof Text' },
    title: 'Book of Proof (3rd Ed.)',
    author: 'Richard Hammack · Virginia Commonwealth University',
  },
  {
    role: { id: 'Rujukan MIT 6.042J (Terbuka)', en: 'MIT 6.042J Open Textbook' },
    title: 'Mathematics for Computer Science',
    author: 'Eric Lehman, F. Thomson Leighton & Albert R. Meyer · MIT',
  },
  {
    role: { id: 'Rujukan ITB / UI / UPI / UNY', en: 'ITB / UI / UPI / UNY Core Benchmark' },
    title: 'Discrete Mathematics and Its Applications (8th Ed.)',
    author: 'Kenneth H. Rosen · McGraw-Hill',
  },
  {
    role: { id: 'Kanon Riset Pendidikan Matematika (MER)', en: 'Mathematics Education Research Canon' },
    title: 'How Humans Learn to Think Mathematically',
    author: 'David Tall · Cambridge University Press (Tall–Vinner / APOS)',
  },
  {
    role: { id: 'Kanon Didaktik & Heuristik', en: 'Didactics & Heuristics Canon' },
    title: 'Revisiting Mathematics Education & How to Solve It',
    author: 'Hans Freudenthal (Utrecht) & George Pólya (Stanford)',
  },
];

export const BILINGUAL_GLOSSARY: GlossaryEntry[] = [
  {
    id: 'g-implication',
    termEn: 'Material Implication (Conditional)',
    termId: 'Implikasi Material',
    symbol: R`P \to Q \equiv \neg P \lor Q`,
    sectionId: section01.id,
    definition: {
      id: R`Proposisi majemuk yang bernilai salah hanya jika anteseden $P$ benar dan konsekuen $Q$ salah.`,
      en: R`A compound proposition that is false exclusively when antecedent $P$ is true and consequent $Q$ is false.`,
    },
  },
  {
    id: 'g-vacuous',
    termEn: 'Vacuous Truth',
    termId: 'Kebenaran Kosong',
    symbol: R`F \to Q \equiv T`,
    sectionId: section01.id,
    definition: {
      id: R`Kebenaran otomatis suatu implikasi $P \to Q$ saat hipotesis $P$ salah, atau kuantor universal $\forall x \in \emptyset,\, P(x)$.`,
      en: R`Automatic truth of a conditional $P \to Q$ when $P$ is false, or of a universal claim over the empty set $\forall x \in \emptyset,\, P(x)$.`,
    },
  },
  {
    id: 'g-contrapositive',
    termEn: 'Contrapositive',
    termId: 'Kontraposisi',
    symbol: R`\neg Q \to \neg P`,
    sectionId: section01.id,
    definition: {
      id: R`Bentuk logis yang selalu ekuivalen dengan $P \to Q$ (berbeda dari konvers $Q \to P$ yang tidak ekuivalen).`,
      en: R`The conditional $\neg Q \to \neg P$, always logically equivalent to $P \to Q$ (unlike the converse $Q \to P$).`,
    },
  },
  {
    id: 'g-quantifier',
    termEn: 'Universal & Existential Quantifiers',
    termId: 'Kuantor Universal & Eksistensial',
    symbol: R`\forall x,\; \exists y`,
    sectionId: section01.id,
    definition: {
      id: R`Operator predikat yang mengikat variabel pada domain; urutan $\forall x\,\exists y$ dan $\exists y\,\forall x$ umumnya berbeda makna.`,
      en: R`Predicate binders over a domain of discourse; $\forall x\,\exists y$ and $\exists y\,\forall x$ are generally non-equivalent.`,
    },
  },
  {
    id: 'g-wason',
    termEn: 'Wason Selection Task',
    termId: 'Tugas Seleksi Wason',
    sectionId: section01.id,
    definition: {
      id: R`Eksperimen kognitif klasik (1966) yang menyingkap kecenderungan manusia menguji konfirmasi ($Q$) alih-alih falsifikasi ($\neg Q$) pada implikasi.`,
      en: R`Classic 1966 cognitive experiment revealing human bias toward confirming $Q$ rather than falsifying via $\neg Q$ in conditionals.`,
    },
  },
  {
    id: 'g-extensionality',
    termEn: 'Axiom of Extensionality',
    termId: 'Aksioma Ekstensionalitas',
    symbol: R`A = B \iff (A \subseteq B \land B \subseteq A)`,
    sectionId: section02.id,
    definition: {
      id: R`Aksioma ZFC yang menyatakan identitas suatu himpunan ditentukan sepenuhnya oleh elemen-elemennya.`,
      en: R`ZFC axiom asserting that a set is uniquely determined solely by its elements.`,
    },
  },
  {
    id: 'g-powerset',
    termEn: 'Power Set',
    termId: 'Himpunan Kuasa',
    symbol: R`\mathcal{P}(A) = \{S \mid S \subseteq A\}`,
    sectionId: section02.id,
    definition: {
      id: R`Himpunan semua himpunan bagian dari $A$; untuk himpunan berhingga berukuran $n$, $|\mathcal{P}(A)| = 2^n$.`,
      en: R`The collection of all subsets of $A$; for a finite set of size $n$, $|\mathcal{P}(A)| = 2^n$.`,
    },
  },
  {
    id: 'g-symdiff',
    termEn: 'Symmetric Difference',
    termId: 'Selisih Simetris',
    symbol: R`A \triangle B = (A \setminus B) \cup (B \setminus A)`,
    sectionId: section02.id,
    definition: {
      id: R`Himpunan elemen yang berada di tepat satu dari $A$ atau $B$, sejajar dengan operator logika XOR.`,
      en: R`The set of elements belonging to exactly one of $A$ or $B$, paralleling logical exclusive OR (XOR).`,
    },
  },
  {
    id: 'g-russell',
    termEn: "Russell's Paradox",
    termId: 'Paradoks Russell',
    symbol: R`R = \{x \mid x \notin x\}`,
    sectionId: section02.id,
    definition: {
      id: R`Kontradiksi $R \in R \iff R \notin R$ yang meruntuhkan komprehensi tanpa batas dan melahirkan Aksioma Pemisahan Zermelo.`,
      en: R`The contradiction $R \in R \iff R \notin R$ refuting unrestricted comprehension and motivating Zermelo’s Separation Axiom.`,
    },
  },
  {
    id: 'g-contradiction',
    termEn: 'Proof by Contradiction (Reductio ad Absurdum)',
    termId: 'Bukti dengan Kontradiksi',
    symbol: R`(P \land \neg Q) \implies \bot`,
    sectionId: section03.id,
    definition: {
      id: R`Metode bukti dengan mengandaikan negasi kesimpulan lalu menurunkan pernyataan mustahil ($R \land \neg R$).`,
      en: R`Proof strategy assuming the negation of the desired claim and deriving a logical impossibility ($R \land \neg R$).`,
    },
  },
  {
    id: 'g-proof-scheme',
    termEn: 'Proof Scheme (Harel & Sowder)',
    termId: 'Skema Bukti (Harel & Sowder)',
    sectionId: section03.id,
    definition: {
      id: R`Kerangka MER yang mengklasifikasikan keyakinan pembuktian siswa menjadi *External Conviction*, *Empirical*, dan *Analytical/Deductive*.`,
      en: R`MER taxonomy classifying what convinces learners of mathematical truth: *External Conviction*, *Empirical*, and *Analytical/Deductive*.`,
    },
  },
  {
    id: 'g-wop',
    termEn: 'Well-Ordering Principle (WOP)',
    termId: 'Prinsip Terurut Baik',
    symbol: R`\emptyset \neq S \subseteq \mathbb{N}_0 \implies \exists \min S`,
    sectionId: section04.id,
    definition: {
      id: R`Setiap himpunan bagian tak kosong bilangan bulat non-negatif memiliki elemen minimum; ekuivalen dengan induksi matematis.`,
      en: R`Every nonempty subset of nonnegative integers has a least element; logically equivalent to mathematical induction.`,
    },
  },
  {
    id: 'g-strong-ind',
    termEn: 'Strong (Complete) Induction',
    termId: 'Induksi Kuat (Lengkap)',
    symbol: R`\big(\forall j \le k,\, P(j)\big) \to P(k+1)`,
    sectionId: section04.id,
    definition: {
      id: R`Varian induksi yang mengasumsikan seluruh kasus terdahulu $j \le k$ untuk menurunkan $P(k+1)$, krusial pada faktorisasi prima dan rekursi.`,
      en: R`Induction variant assuming all prior cases $j \le k$ to deduce $P(k+1)$, indispensable for prime factorization and recurrences.`,
    },
  },
  {
    id: 'g-equiv-rel',
    termEn: 'Equivalence Relation',
    termId: 'Relasi Ekuivalensi',
    symbol: R`a \sim b`,
    sectionId: section05.id,
    definition: {
      id: R`Relasi biner yang refleksif, simetris, dan transitif; mempartisi domainnya ke dalam kelas-kelas ekuivalensi yang saling lepas.`,
      en: R`A reflexive, symmetric, and transitive binary relation; induces an exact partition of its domain into disjoint equivalence classes.`,
    },
  },
  {
    id: 'g-quotient',
    termEn: 'Quotient Set',
    termId: 'Himpunan Kuosien',
    symbol: R`A / {\sim} = \{[a] \mid a \in A\}`,
    sectionId: section05.id,
    definition: {
      id: R`Himpunan seluruh kelas ekuivalensi yang diinduksi oleh $\sim$ pada $A$, misalnya $\mathbb{Z}/n\mathbb{Z}$ dan konstruksi $\mathbb{Q}$.`,
      en: R`The set of all equivalence classes induced by $\sim$ on $A$, exemplified by $\mathbb{Z}/n\mathbb{Z}$ and the construction of $\mathbb{Q}$.`,
    },
  },
  {
    id: 'g-well-defined',
    termEn: 'Well-Defined Operation',
    termId: 'Operasi Terdefinisi dengan Baik',
    sectionId: section05.id,
    definition: {
      id: R`Syarat bahwa nilai suatu operasi/fungsi pada kelas ekuivalensi tidak bergantung pada wakil elemen yang dipilih.`,
      en: R`Condition ensuring that a map or operation on equivalence classes produces the same result regardless of chosen representatives.`,
    },
  },
  {
    id: 'g-poset',
    termEn: 'Partially Ordered Set (Poset) & Hasse Diagram',
    termId: 'Himpunan Terurut Parsial & Diagram Hasse',
    symbol: R`(A, \preceq)`,
    sectionId: section05.id,
    definition: {
      id: R`Himpunan dengan relasi refleksif, antisimetris, dan transitif; digambarkan ringkas tanpa gelung diri dan busur transitif melalui Diagram Hasse.`,
      en: R`A set equipped with a reflexive, antisymmetric, transitive order; depicted compactly without self-loops or transitive edges via a Hasse diagram.`,
    },
  },
  {
    id: 'g-injective',
    termEn: 'Injective (One-to-One) Function',
    termId: 'Fungsi Injektif (Satu-ke-Satu)',
    symbol: R`f(x_1)=f(x_2) \implies x_1=x_2`,
    sectionId: section06.id,
    definition: {
      id: R`Fungsi yang memetakan setiap masukan berbeda ke keluaran yang berbeda pula (setiap anggota kodomain menerima paling banyak 1 panah).`,
      en: R`A function sending distinct inputs to distinct outputs (each codomain element is hit by at most one arrow).`,
    },
  },
  {
    id: 'g-surjective',
    termEn: 'Surjective (Onto) Function',
    termId: 'Fungsi Surjektif (Pada)',
    symbol: R`\forall y \in B,\,\exists x \in A,\, f(x)=y`,
    sectionId: section06.id,
    definition: {
      id: R`Fungsi yang daerah hasilnya mencakup seluruh kodomain ($f(A) = B$).`,
      en: R`A function whose image covers its entire codomain ($f(A) = B$).`,
    },
  },
  {
    id: 'g-bijective',
    termEn: 'Bijection (One-to-One Correspondence)',
    termId: 'Bijeksi (Korespondensi Satu-ke-Satu)',
    symbol: R`|A| = |B|`,
    sectionId: section06.id,
    definition: {
      id: R`Fungsi yang sekaligus injektif dan surjektif; syarat perlu dan cukup keberadaan invers $f^{-1}$ serta definisi kesamaan kardinalitas Cantor.`,
      en: R`A simultaneously injective and surjective map; necessary and sufficient for two-sided invertibility and Cantor’s definition of equinumerosity.`,
    },
  },
  {
    id: 'g-cardinality',
    termEn: 'Countable vs. Uncountable Infinity',
    termId: 'Tak Hingga Terbilang vs. Tak Terbilang',
    symbol: R`\aleph_0 = |\mathbb{N}| < |\mathbb{R}| = \mathfrak{c}`,
    sectionId: section06.id,
    definition: {
      id: R`Himpunan terbilang dapat dibijeksikan dengan $\mathbb{N}$ ($\mathbb{Z}, \mathbb{Q}$), sedangkan $\mathbb{R}$ dan $\mathcal{P}(\mathbb{N})$ tak terbilang (Argumen Diagonal Cantor).`,
      en: R`Countably infinite sets biject with $\mathbb{N}$ ($\mathbb{Z}, \mathbb{Q}$), while $\mathbb{R}$ and $\mathcal{P}(\mathbb{N})$ are strictly larger (Cantor’s Diagonal Argument).`,
    },
  },
  {
    id: 'g-concept-image',
    termEn: 'Concept Image vs. Concept Definition',
    termId: 'Citra Konsep vs. Definisi Konsep (Tall & Vinner)',
    sectionId: section06.id,
    definition: {
      id: R`Pembedaan antara total struktur mental/visual di benak siswa (*concept image*) dan rumusan formal matematika (*concept definition*).`,
      en: R`Distinction between the entire mental picture/associations a learner holds (*concept image*) and the formal mathematical specification (*concept definition*).`,
    },
  },
  {
    id: 'g-apos',
    termEn: 'APOS Theory (Dubinsky)',
    termId: 'Teori APOS (Action–Process–Object–Schema)',
    sectionId: section06.id,
    definition: {
      id: R`Teori kognitif Pendidikan Matematika Universitas yang memetakan konstruksi mental mahasiswa dari Aksi prosedural menuju Proses, Objek, dan Skema.`,
      en: R`Constructivist undergraduate mathematics education framework tracing mental progression from procedural Action to Process, Object, and Schema.`,
    },
  },
  {
    id: 'g-rme',
    termEn: 'Realistic Mathematics Education (RME)',
    termId: 'Pendidikan Matematika Realistik (Freudenthal)',
    sectionId: section01.id,
    definition: {
      id: R`Filsafat didaktik Hans Freudenthal (Utrecht) yang memandang matematika sebagai aktivitas manusia melalui matematisasi horizontal (konteks) menuju vertikal (formal).`,
      en: R`Hans Freudenthal’s didactical philosophy treating mathematics as a human activity progressing from horizontal (contextual) to vertical (formal) mathematization.`,
    },
  },
];

export const MATH_EDU_ROADMAP: RoadmapCourse[] = [
  // SEMESTER 1
  {
    code: 'PM1101',
    semester: 1,
    credits: 4,
    track: 'Mathematics Core',
    status: 'active',
    title: {
      id: 'Dasar-Dasar Matematika: Logika, Himpunan & Pembuktian',
      en: 'Foundations of Mathematics: Logic, Set Theory & Proof',
    },
    benchmark: 'ITB / UI / UPI / UNY · MIT 6.042J · Stanford MATH 56 · Cambridge IA',
    description: {
      id: 'Gerbang penalaran deduktif universitas: logika predikat, ZFC, teknik pembuktian, induksi kuat, kelas ekuivalensi, poset, fungsi, kardinalitas Cantor, dan kerangka MER/PCK.',
      en: 'Gateway to university deductive reasoning: predicate logic, ZFC, proof methods, strong induction, equivalence classes, posets, functions, Cantor cardinality, and MER/PCK.',
    },
  },
  {
    code: 'MA1101',
    semester: 1,
    credits: 4,
    track: 'Mathematics Core',
    status: 'planned',
    title: {
      id: 'Kalkulus Diferensial & Pemodelan Perubahan',
      en: 'Differential Calculus & Conceptual Rate Modeling',
    },
    benchmark: 'ITB MA1101 · UI · UPI/UNY · MIT 18.01 · Tall (Calculus Imagery)',
    description: {
      id: 'Sistem bilangan real, limit ε–δ, kekontinuan, turunan, Teorema Nilai Rata-Rata, dan optimasi dipadukan dengan analisis hambatan kognitif limit & turunan.',
      en: 'Real numbers, ε–δ limits, continuity, derivatives, Mean Value Theorem, and optimization paired with cognitive diagnostics of calculus misconceptions.',
    },
  },
  {
    code: 'GE1101',
    semester: 1,
    credits: 3,
    track: 'Mathematics Core',
    status: 'planned',
    title: {
      id: 'Geometri Euclid, Aksiomatika & Transformasi Bidang',
      en: 'Euclidean Geometry, Axiomatics & Planar Transformations',
    },
    benchmark: 'UPI / UNY Geometri Bidang · Hilbert Axioms · van Hiele Levels',
    description: {
      id: 'Aksioma kongruensi, kesebangunan, geometri lingkaran, isometri bidang, serta pemetaan tahap berpikir geometris van Hiele untuk pembelajaran sekolah.',
      en: 'Congruence axioms, similarity, circle geometry, planar isometries, and van Hiele levels of geometric thought for classroom pedagogy.',
    },
  },

  // SEMESTER 2
  {
    code: 'MA1201',
    semester: 2,
    credits: 4,
    track: 'Mathematics Core',
    status: 'planned',
    title: {
      id: 'Kalkulus Integral, Deret Tak Hingga & Persamaan Diferensial Dasar',
      en: 'Integral Calculus, Infinite Series & Intro ODEs',
    },
    benchmark: 'ITB MA1201 · UI · MIT 18.01SC · Spivak / Stewart',
    description: {
      id: 'Integral Riemann–Darboux, Teorema Dasar Kalkulus, teknik integrasi, uji kekonvergenan deret pangkat Taylor, serta pemodelan dinamika pertumbuhan.',
      en: 'Riemann–Darboux integrals, Fundamental Theorem of Calculus, integration techniques, Taylor series convergence tests, and dynamic growth modeling.',
    },
  },
  {
    code: 'AL1201',
    semester: 2,
    credits: 3,
    track: 'Mathematics Core',
    status: 'planned',
    title: {
      id: 'Aljabar Linear Elementer & Geometri Ruang Vektor',
      en: 'Elementary Linear Algebra & Vector Space Geometry',
    },
    benchmark: 'ITB MA2021 · MIT 18.06 (Gilbert Strang) · 3Blue1Brown',
    description: {
      id: 'Sistem linear, matriks, determinan, ruang vektor abstrak, transformasi linear, nilai eigen & vektor eigen dengan visualisasi geometris intuitif.',
      en: 'Linear systems, matrices, determinants, abstract vector spaces, linear maps, eigenvalues & eigenvectors with geometric intuition.',
    },
  },
  {
    code: 'PD1201',
    semester: 2,
    credits: 3,
    track: 'Math Education (MER/PCK)',
    status: 'planned',
    title: {
      id: 'Landasan Pendidikan Matematika & RME Freudenthal',
      en: 'Foundations of Mathematics Education & Freudenthal RME',
    },
    benchmark: 'UPI / UNY PMRI · Freudenthal Institute (Utrecht) · NCTM',
    description: {
      id: 'Filsafat pendidikan matematika, matematisasi horizontal–vertikal, desain lintasan belajar (*Hypothetical Learning Trajectory*), dan kurikulum matematika global.',
      en: 'Philosophy of math education, horizontal–vertical mathematization, Hypothetical Learning Trajectories (HLT), and international curricula.',
    },
  },

  // SEMESTER 3
  {
    code: 'NT2101',
    semester: 3,
    credits: 3,
    track: 'Mathematics Core',
    status: 'planned',
    title: {
      id: 'Teori Bilangan Elementer & Aritmetika Modular',
      en: 'Elementary Number Theory & Modular Arithmetic',
    },
    benchmark: 'UI / ITB / UPI · Burton · Cambridge IA Numbers & Sets',
    description: {
      id: 'Algoritma Euclid, Teorema Sisa Cina, Teorema Kecil Fermat, fungsi Euler φ(n), persamaan Diophantine, serta aplikasi kriptografi RSA.',
      en: 'Euclid’s Algorithm, Chinese Remainder Theorem, Fermat’s Little Theorem, Euler’s totient φ(n), Diophantine equations, and RSA cryptography.',
    },
  },
  {
    code: 'ST2101',
    semester: 3,
    credits: 3,
    track: 'Applied & Computing',
    status: 'planned',
    title: {
      id: 'Teori Peluang, Kombinatorika & Statistika Matematis',
      en: 'Probability Theory, Combinatorics & Mathematical Statistics',
    },
    benchmark: 'ITB MA2081 · MIT 6.041 / Harvard STAT 110 (Blitzstein)',
    description: {
      id: 'Aksioma Kolmogorov, probabilitas bersyarat Bayes, peubah acak diskrit/kontinu, Hukum Bilangan Besar, Teorema Limit Pusat, dan literasi statistika.',
      en: 'Kolmogorov axioms, Bayesian conditioning, discrete/continuous random variables, Law of Large Numbers, Central Limit Theorem, and statistical literacy.',
    },
  },
  {
    code: 'PD2101',
    semester: 3,
    credits: 3,
    track: 'Math Education (MER/PCK)',
    status: 'planned',
    title: {
      id: 'Psikologi Kognitif Pembelajaran Matematika (APOS & MER)',
      en: 'Cognitive Psychology of Math Learning (APOS & MER)',
    },
    benchmark: 'Teachers College Columbia · David Tall · Ed Dubinsky · Brousseau',
    description: {
      id: 'Teori Situasi Didaktis Brousseau, hambatan epistemologis, Teori APOS, miskonsepsi aljabar/kalkulus, dan asesmen diagnostik berpikir tingkat tinggi (HOTS).',
      en: 'Brousseau’s Theory of Didactical Situations, epistemological obstacles, APOS analysis, algebra/calculus misconceptions, and HOTS diagnostic assessment.',
    },
  },

  // SEMESTER 4
  {
    code: 'AN2201',
    semester: 4,
    credits: 4,
    track: 'Mathematics Core',
    status: 'planned',
    title: {
      id: 'Analisis Real I: Kelengkapan, Barisan & Kekontinuan Seragam',
      en: 'Real Analysis I: Completeness, Sequences & Uniform Continuity',
    },
    benchmark: 'ITB MA3131 · UI · Bartle & Sherbert · Abbott · Rudin',
    description: {
      id: 'Aksioma supremum, Teorema Bolzano–Weierstrass, barisan Cauchy, kekompakan Heine–Borel, kekontinuan seragam, dan kritik tajam definisi limit.',
      en: 'Supremum axiom, Bolzano–Weierstrass, Cauchy sequences, Heine–Borel compactness, uniform continuity, and rigorous analysis foundations.',
    },
  },
  {
    code: 'AL2201',
    semester: 4,
    credits: 4,
    track: 'Mathematics Core',
    status: 'planned',
    title: {
      id: 'Aljabar Abstrak I: Struktur Grup, Ring & Homomorfisma',
      en: 'Abstract Algebra I: Groups, Rings & Homomorphisms',
    },
    benchmark: 'ITB MA3021 · UI · Gallian · Fraleigh · Harvard Math 122',
    description: {
      id: 'Grup simetri & siklik, Teorema Lagrange, subgrup normal, grup kuosien, Teorema Isomorfisma Pertama, dan koneksi struktur polinomial sekolah.',
      en: 'Symmetric & cyclic groups, Lagrange’s Theorem, normal subgroups, quotient groups, First Isomorphism Theorem, and school polynomial links.',
    },
  },
  {
    code: 'PD2201',
    semester: 4,
    credits: 3,
    track: 'Math Education (MER/PCK)',
    status: 'planned',
    title: {
      id: 'Rekayasa Didaktis, Teknologi GeoGebra/Desmos & Micro-Teaching',
      en: 'Didactical Engineering, GeoGebra/Desmos & Micro-Teaching',
    },
    benchmark: 'UPI / UNY Micro-Teaching · Artigue Didactical Engineering',
    description: {
      id: 'Perancangan pembelajaran interaktif berbasis GeoGebra/Python, analisis rekaman kelas, komunikasi pembuktian lisan, dan praktik mengajar terbimbing.',
      en: 'Interactive lesson engineering with GeoGebra/Python, classroom discourse analysis, oral proof communication, and supervised micro-teaching.',
    },
  },
];
